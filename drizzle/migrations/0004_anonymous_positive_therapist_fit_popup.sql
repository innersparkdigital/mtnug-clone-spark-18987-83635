CREATE OR REPLACE FUNCTION public.positive_therapist_popup_reviews()
RETURNS TABLE (id uuid, reviewer_name text, rating integer, comment text, is_verified boolean, created_at timestamptz, therapist_fit text, specialists jsonb)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
 SELECT r.id, 'A client'::text, r.rating::integer, NULL::text, r.is_verified, r.created_at,
 f.therapist_fit,
 jsonb_build_object('id', s.id, 'name', s.name, 'image_url', s.image_url, 'is_active', s.is_active)
 FROM public.specialist_reviews r
 JOIN public.specialists s ON s.id = r.specialist_id
 JOIN public.session_feedback f ON f.id = r.source_feedback_id
 WHERE r.is_verified = true AND r.rating BETWEEN 4 AND 5 AND s.is_active = true
 AND f.therapist_fit IN ('Very comfortable — felt safe and heard', 'Comfortable — it went well')
 ORDER BY r.created_at DESC, r.id DESC LIMIT 12;
$$;
REVOKE ALL ON FUNCTION public.positive_therapist_popup_reviews() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.positive_therapist_popup_reviews() TO anon, authenticated, service_role;
COMMENT ON FUNCTION public.positive_therapist_popup_reviews() IS 'Anonymous positive structured therapist-fit feedback for the public booking popup; excludes client details and free-text comments.';