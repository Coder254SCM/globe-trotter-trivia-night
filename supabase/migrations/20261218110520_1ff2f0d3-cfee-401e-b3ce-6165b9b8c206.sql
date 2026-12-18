DROP POLICY IF EXISTS "Users can update own sessions" ON public.quiz_sessions;
CREATE POLICY "Users can update own sessions" ON public.quiz_sessions
  FOR UPDATE TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);