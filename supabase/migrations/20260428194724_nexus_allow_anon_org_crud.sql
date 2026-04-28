/*
  # Allow anon role to perform CRUD on core tables
  
  Auth is not yet enabled in this phase. These policies allow the anon (unauthenticated)
  Supabase client to read and write organizations and identity_records so the UI works
  without a logged-in session. These will be replaced with auth-scoped policies in Epic 2
  when authentication is added.
*/

-- Organizations: allow anon read/write
CREATE POLICY "Anon can view organizations"
  ON public.organizations FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anon can insert organizations"
  ON public.organizations FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anon can update organizations"
  ON public.organizations FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

-- Identity records: allow anon read/write
CREATE POLICY "Anon can view identity records"
  ON public.identity_records FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anon can insert identity records"
  ON public.identity_records FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anon can update identity records"
  ON public.identity_records FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);
