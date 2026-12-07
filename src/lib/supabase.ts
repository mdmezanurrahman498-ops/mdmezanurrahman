import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://kmdklukqnzshjgdqkdrb.supabase.co'
const supabasePublishableKey = 'sb_publishable_9HYfpud0LoKdY7MmfdT9Gg__fsMGLMB'

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
})
