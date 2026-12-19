-- 1. Deactivated therapists lose access immediately
CREATE OR REPLACE FUNCTION public.is_client_therapist(_client_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.therapist_clients tc
    JOIN public.therapist_accounts ta ON ta.id = tc.therapist_id
    WHERE tc.id = _client_id AND ta.user_id = auth.uid() AND ta.is_active = true
  );
$function$;

DROP POLICY IF EXISTS "Therapists manage own clients" ON public.therapist_clients;
CREATE POLICY "Therapists manage own clients" ON public.therapist_clients
FOR ALL TO authenticated
USING (therapist_id IN (SELECT ta.id FROM public.therapist_accounts ta WHERE ta.user_id = (SELECT auth.uid()) AND ta.is_active = true))
WITH CHECK (therapist_id IN (SELECT ta.id FROM public.therapist_accounts ta WHERE ta.user_id = (SELECT auth.uid()) AND ta.is_active = true));

CREATE OR REPLACE FUNCTION public.therapist_question_set_stats()
RETURNS json
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $function$
  WITH me AS (
    SELECT id FROM public.therapist_accounts WHERE user_id = auth.uid() AND is_active = true
  ),
  sets AS (
    SELECT qs.* FROM public.therapist_question_sets qs
    WHERE qs.therapist_id IN (SELECT id FROM me)
  ),
  usage AS (
    SELECT
      (at.config->>'question_set_id')::uuid AS set_id,
      count(DISTINCT at.id) AS times_assigned,
      count(ts.id) AS responses,
      round(avg(ts.screening_score)::numeric, 1) AS avg_score,
      max(ts.submitted_at) AS last_response_at
    FROM public.assignment_tools at
    JOIN public.client_assignments ca ON ca.id = at.assignment_id
    LEFT JOIN public.tool_submissions ts
      ON ts.assignment_tool_id = at.id AND ts.submission_type = 'final'
    WHERE ca.therapist_id IN (SELECT id FROM me)
      AND at.config->>'question_set_id' IS NOT NULL
    GROUP BY 1
  )
  SELECT COALESCE(json_agg(row_to_json(x) ORDER BY x.created_at DESC), '[]'::json)
  FROM (
    SELECT s.id, s.title, s.description, s.intro, s.questions,
           s.scoring_enabled, s.max_score, s.is_active, s.created_at, s.updated_at,
           COALESCE(u.times_assigned, 0) AS times_assigned,
           COALESCE(u.responses, 0) AS responses,
           u.avg_score,
           u.last_response_at
    FROM sets s
    LEFT JOIN usage u ON u.set_id = s.id
  ) x;
$function$;

-- 2. The old permanent client link can no longer read therapy details
REVOKE EXECUTE ON FUNCTION public.client_snapshot(uuid) FROM PUBLIC, anon, authenticated;

-- 3. Corporate screening: completion needs the employee's own code or link
DROP FUNCTION IF EXISTS public.complete_employee_screening(uuid, text);
CREATE FUNCTION public.complete_employee_screening(_employee_id uuid, _gender text DEFAULT NULL, _proof text DEFAULT NULL)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF _proof IS NULL OR length(btrim(_proof)) < 6 THEN
    RETURN false;
  END IF;
  UPDATE public.corporate_employees
  SET screening_completed = true,
      gender = CASE WHEN _gender IS NULL OR length(_gender) > 40 THEN gender ELSE _gender END,
      updated_at = now()
  WHERE id = _employee_id
    AND (access_code = upper(btrim(_proof)) OR secure_token = btrim(_proof));
  RETURN FOUND;
END;
$function$;
GRANT EXECUTE ON FUNCTION public.complete_employee_screening(uuid, text, text) TO anon, authenticated, service_role;

ALTER TABLE public.corporate_employees
  ALTER COLUMN access_code SET DEFAULT upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));

-- 4. Doctor commissions are decided by the server
REVOKE EXECUTE ON FUNCTION public.recalc_doctor_monthly_commissions(uuid, timestamptz) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.guard_doctor_referral_insert()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NOT NULL AND NOT public.has_role(auth.uid(), 'admin') THEN
    NEW.status := 'new';
    NEW.payment_status := 'not_paid';
    NEW.payment_amount := 0;
    NEW.commission_rate := 10.00;
    NEW.commission_amount := 0;
    NEW.commission_status := 'unearned';
    NEW.admin_notes := NULL;
  END IF;
  RETURN NEW;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.guard_doctor_referral_insert() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS a_guard_doctor_referral_insert ON public.doctor_referrals;
CREATE TRIGGER a_guard_doctor_referral_insert
BEFORE INSERT ON public.doctor_referrals
FOR EACH ROW EXECUTE FUNCTION public.guard_doctor_referral_insert();

CREATE OR REPLACE FUNCTION public.guard_commission_claim_insert()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NOT NULL AND NOT public.has_role(auth.uid(), 'admin') THEN
    NEW.status := 'pending';
    NEW.amount := 0;
    NEW.paid_at := NULL;
    NEW.admin_notes := NULL;
  END IF;
  RETURN NEW;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.guard_commission_claim_insert() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS a_guard_commission_claim_insert ON public.commission_claims;
CREATE TRIGGER a_guard_commission_claim_insert
BEFORE INSERT ON public.commission_claims
FOR EACH ROW EXECUTE FUNCTION public.guard_commission_claim_insert();

CREATE OR REPLACE FUNCTION public.guard_commission_claim_item_insert()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  _claim_doctor uuid;
  _ref record;
BEGIN
  IF auth.uid() IS NOT NULL AND NOT public.has_role(auth.uid(), 'admin') THEN
    SELECT doctor_id INTO _claim_doctor FROM public.commission_claims WHERE id = NEW.claim_id;
    SELECT doctor_id, commission_status, commission_amount INTO _ref
      FROM public.doctor_referrals WHERE id = NEW.referral_id;
    IF _claim_doctor IS NULL OR _ref.doctor_id IS NULL OR _ref.doctor_id <> _claim_doctor THEN
      RAISE EXCEPTION 'This referral does not belong to the doctor making the claim';
    END IF;
    IF _ref.commission_status <> 'earned' THEN
      RAISE EXCEPTION 'This referral has no earned commission to claim';
    END IF;
    NEW.amount := COALESCE(_ref.commission_amount, 0);
  END IF;
  RETURN NEW;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.guard_commission_claim_item_insert() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS a_guard_commission_claim_item_insert ON public.commission_claim_items;
CREATE TRIGGER a_guard_commission_claim_item_insert
BEFORE INSERT ON public.commission_claim_items
FOR EACH ROW EXECUTE FUNCTION public.guard_commission_claim_item_insert();

CREATE OR REPLACE FUNCTION public.sync_commission_claim_total()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NOT NULL AND NOT public.has_role(auth.uid(), 'admin') THEN
    UPDATE public.commission_claims c
    SET amount = (SELECT COALESCE(sum(i.amount), 0) FROM public.commission_claim_items i WHERE i.claim_id = NEW.claim_id)
    WHERE c.id = NEW.claim_id;
  END IF;
  RETURN NEW;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.sync_commission_claim_total() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS z_sync_commission_claim_total ON public.commission_claim_items;
CREATE TRIGGER z_sync_commission_claim_total
AFTER INSERT ON public.commission_claim_items
FOR EACH ROW EXECUTE FUNCTION public.sync_commission_claim_total();

-- 5. Visitor-written tracking tables accept only sensible values
DROP POLICY IF EXISTS "Anyone can log faq events" ON public.campaign_faq_events;
CREATE POLICY "Anyone can log faq events" ON public.campaign_faq_events
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(session_id)) BETWEEN 1 AND 200
  AND length(btrim(event_type)) BETWEEN 1 AND 100
  AND (language IS NULL OR length(language) <= 20)
  AND (item_index IS NULL OR item_index BETWEEN 0 AND 1000)
);

DROP POLICY IF EXISTS "Anyone can insert chat events" ON public.chat_events;
CREATE POLICY "Anyone can insert chat events" ON public.chat_events
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(event_type)) BETWEEN 1 AND 100
  AND event_type <> 'high_risk_detected'
  AND (metadata IS NULL OR pg_column_size(metadata) <= 8192)
);

DROP POLICY IF EXISTS "Anyone can record a Kenya page visit" ON public.kenya_page_visits;
CREATE POLICY "Anyone can record a Kenya page visit" ON public.kenya_page_visits
FOR INSERT TO anon, authenticated
WITH CHECK (
  (session_id IS NULL OR length(session_id) <= 200)
  AND (source IS NULL OR length(source) <= 300)
  AND (device_type IS NULL OR length(device_type) <= 50)
  AND (user_agent IS NULL OR length(user_agent) <= 1000)
  AND (referrer IS NULL OR length(referrer) <= 2000)
  AND (path IS NULL OR length(path) <= 1000)
);

DROP POLICY IF EXISTS "Anyone can insert page visits" ON public.mindcheck_page_visits;
CREATE POLICY "Anyone can insert page visits" ON public.mindcheck_page_visits
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(session_id)) BETWEEN 1 AND 200
  AND (source IS NULL OR length(source) <= 300)
  AND (device_type IS NULL OR length(device_type) <= 50)
  AND (user_agent IS NULL OR length(user_agent) <= 1000)
  AND (referrer IS NULL OR length(referrer) <= 2000)
);

-- Chat sessions are created by the chat assistant itself, never directly by visitors
DROP POLICY IF EXISTS "Anyone can create chat sessions" ON public.chat_sessions;

-- 6. Mind-Check analytics need a recently entered password, checked by the server
CREATE OR REPLACE FUNCTION public.has_recent_password_check(_minutes integer DEFAULT 30)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM jsonb_array_elements(COALESCE(auth.jwt() -> 'amr', '[]'::jsonb)) a
    WHERE jsonb_typeof(a) = 'object'
      AND a ->> 'method' = 'password'
      AND (a ->> 'timestamp') ~ '^[0-9]+$'
      AND to_timestamp((a ->> 'timestamp')::bigint) > now() - make_interval(mins => LEAST(GREATEST(COALESCE(_minutes, 30), 1), 120))
  );
$function$;
REVOKE EXECUTE ON FUNCTION public.has_recent_password_check(integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_recent_password_check(integer) TO authenticated, service_role;

CREATE POLICY "Recent password needed to read assessment sessions" ON public.assessment_sessions
AS RESTRICTIVE FOR SELECT TO authenticated USING ((SELECT public.has_recent_password_check(30)));
CREATE POLICY "Recent password needed to read assessment emails" ON public.assessment_emails
AS RESTRICTIVE FOR SELECT TO authenticated USING ((SELECT public.has_recent_password_check(30)));
CREATE POLICY "Recent password needed to read page visits" ON public.mindcheck_page_visits
AS RESTRICTIVE FOR SELECT TO authenticated USING ((SELECT public.has_recent_password_check(30)));
CREATE POLICY "Recent password needed to read WHO-5 sessions" ON public.who5_sessions
AS RESTRICTIVE FOR SELECT TO authenticated USING ((SELECT public.has_recent_password_check(30)));

-- Email Segments keeps working: addresses and dates only, admins only
CREATE OR REPLACE FUNCTION public.admin_list_assessment_contact_emails()
RETURNS TABLE (email text, created_at timestamptz)
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Unauthorized: admin role required';
  END IF;
  RETURN QUERY SELECT ae.email, ae.created_at FROM public.assessment_emails ae ORDER BY ae.created_at DESC;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.admin_list_assessment_contact_emails() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_assessment_contact_emails() TO authenticated, service_role;