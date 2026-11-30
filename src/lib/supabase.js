import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_KEY } from './config.js'

// Solo lo usa el modo desarrollador (/admin.html).
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)
