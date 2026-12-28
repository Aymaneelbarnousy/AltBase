import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jndiyjbqfxkrbhaprmln.supabase.co'
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_qRiFTswyYbDRNzvS5JHuug_LQZ1jUes'

export const supabase = createClient(supabaseUrl, supabasePublishableKey)
