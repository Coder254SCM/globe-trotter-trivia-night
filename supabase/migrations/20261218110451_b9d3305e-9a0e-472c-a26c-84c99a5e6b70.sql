ALTER TABLE public.quiz_sessions ADD COLUMN IF NOT EXISTS picture_pack_id character varying;

GRANT SELECT, INSERT, UPDATE ON public.quiz_sessions TO authenticated;
GRANT ALL ON public.quiz_sessions TO service_role;

DROP POLICY IF EXISTS "Users can update own sessions" ON public.quiz_sessions;
CREATE POLICY "Users can update own sessions" ON public.quiz_sessions
  FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS quiz_sessions_user_started_idx ON public.quiz_sessions (user_id, started_at DESC);
CREATE INDEX IF NOT EXISTS quiz_sessions_country_id_idx ON public.quiz_sessions (country_id);