import { createClient } from '@supabase/supabase-js'
import { createHash } from 'crypto'

// Tables are managed in Supabase rather than generated TypeScript types in
// this API project. Keep the client dynamic until generated database types are
// introduced.
let client: any

/**
 * Server-only Supabase client. The service-role key bypasses RLS, so it must
 * only be configured in the backend's environment and never in the frontend.
 */
export function getSupabase() {
  const url = process.env.SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceRoleKey) {
    throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required')
  }

  if (!client) {
    const keyFingerprint = createHash('sha256').update(serviceRoleKey).digest('hex').slice(0, 12)
    console.info(`Initializing Supabase client for ${new URL(url).host} with key ${keyFingerprint}`)
  }
  client ??= createClient<any>(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  return client
}
