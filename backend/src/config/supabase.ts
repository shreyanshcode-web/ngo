import { createClient } from '@supabase/supabase-js'

// Tables are managed in Supabase rather than generated TypeScript types in
// this API project. Keep the client dynamic until generated database types are
// introduced.
let client: any

function createSupabaseClient() {
  const url = process.env.SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceRoleKey) {
    throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required')
  }

  return createClient<any>(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}

/**
 * Server-only Supabase client. The service-role key bypasses RLS, so it must
 * only be configured in the backend's environment and never in the frontend.
 */
export function getSupabase() {
  client ??= createSupabaseClient()

  return client
}

// Auth login must not reuse the shared service client: signInWithPassword
// sets an in-memory user session that would otherwise affect later requests.
export function createAuthClient() {
  return createSupabaseClient()
}
