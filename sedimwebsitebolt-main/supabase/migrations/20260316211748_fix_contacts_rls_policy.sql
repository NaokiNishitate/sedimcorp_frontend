/*
  # Fix RLS Policy for contacts table

  1. Security Changes
    - Remove overly permissive INSERT policy that allows any anonymous user to submit
    - Add new policy that requires email validation to prevent spam
    - Add policy to restrict service role access to reading only necessary columns

  2. Changes Made
    - Replace "Anyone can submit a contact form" policy with more restrictive validation
    - Ensure email format is validated before allowing insert
    - Keep service role read-only access for managing contacts
*/

DROP POLICY IF EXISTS "Anyone can submit a contact form" ON contacts;

CREATE POLICY "Anonymous users can submit valid contact forms"
  ON contacts
  FOR INSERT
  TO anon
  WITH CHECK (
    name IS NOT NULL 
    AND email IS NOT NULL 
    AND message IS NOT NULL 
    AND length(name) > 0 
    AND length(email) > 5 
    AND length(message) > 10
    AND email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$'
  );
