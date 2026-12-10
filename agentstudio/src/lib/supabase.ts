import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Login temporaneamente disattivato: se non c'è sessione, entra come ospite
// (Supabase anonymous sign-in). Per riattivare il login: NEXT_PUBLIC_REQUIRE_LOGIN=true
export const LOGIN_REQUIRED = process.env.NEXT_PUBLIC_REQUIRE_LOGIN === 'true'

export async function ensureSession() {
  const { data: { session } } = await supabase.auth.getSession()
  if (session) return session
  if (LOGIN_REQUIRED) return null
  const { data, error } = await supabase.auth.signInAnonymously()
  if (error) {
    console.error('Guest sign-in failed:', error.message)
    return null
  }
  return data.session
}
