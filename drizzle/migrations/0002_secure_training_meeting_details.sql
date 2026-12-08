DROP POLICY IF EXISTS "Anyone can view trainings" ON public.trainings;

CREATE OR REPLACE FUNCTION public.list_public_trainings()
RETURNS SETOF jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT to_jsonb(t) - 'meeting_link' - 'meeting_password'
  FROM public.trainings t WHERE t.is_active = true ORDER BY t.training_date ASC
$$;

CREATE OR REPLACE FUNCTION public.get_training_join_details(_training_id uuid, _email text)
RETURNS TABLE (meeting_link text, meeting_password text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT t.meeting_link::text, t.meeting_password::text FROM public.trainings t
  WHERE t.id = _training_id AND t.is_active = true
    AND EXISTS (SELECT 1 FROM public.training_registrations r WHERE r.training_id = t.id AND lower(btrim(r.email)) = lower(btrim(_email)))
$$;

REVOKE ALL ON FUNCTION public.list_public_trainings() FROM public;
REVOKE ALL ON FUNCTION public.get_training_join_details(uuid, text) FROM public;
GRANT EXECUTE ON FUNCTION public.list_public_trainings() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_training_join_details(uuid, text) TO anon, authenticated, service_role;