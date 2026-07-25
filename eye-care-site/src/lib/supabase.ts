import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zkwnndxzpvcigiwhcigd.supabase.co'
const supabaseAnonKey = 'sb_publishable_RDWbpRxEdJh3VS8kN6C-Iw_8adTtQUd'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)