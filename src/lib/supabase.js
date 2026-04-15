import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://iulxshfwsllpqydxjoqv.supabase.co'
const supabaseKey = 'sb_publishable_5n6DwNChPwCNOmRQZd1Lcg_1Uvg7UxD'
export const supabase = createClient(supabaseUrl, supabaseKey)