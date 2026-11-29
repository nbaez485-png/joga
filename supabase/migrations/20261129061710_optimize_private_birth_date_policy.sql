-- Optimize RLS owner check for private birth date updates.
DROP POLICY IF EXISTS private_update_own_birth_date ON public.profile_private;
CREATE POLICY private_update_own_birth_date
  ON public.profile_private
  FOR UPDATE TO authenticated
  USING (id = (select auth.uid()))
  WITH CHECK (id = (select auth.uid()));
