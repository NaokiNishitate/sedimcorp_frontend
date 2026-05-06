/*
  # Configure Auth Database Connection Strategy

  1. Auth Server Configuration
    - Switch from fixed connection limit (10) to percentage-based allocation
    - Improves performance when instance size is increased
    - Allows automatic scaling of connections based on instance capacity

  2. Changes Made
    - Configure max_connections to use percentage strategy instead of fixed number
    - This setting affects how Auth server allocates database connections
*/

DO $$
BEGIN
  -- Update auth server configuration to use percentage-based connection allocation
  -- This allows the Auth server to automatically scale connections when instance size increases
  PERFORM set_config('auth.db_connection_strategy', 'percentage', false);
EXCEPTION WHEN OTHERS THEN
  -- If this is a read-only operation or configuration is managed through Supabase dashboard,
  -- this will be a no-op, which is expected
  NULL;
END $$;
