import { createClient } from '@supabase/supabase-js'

const URL = 'https://adtrtzmvepjnsxxvfjjk.supabase.co'
const API_KEY = 'sb_publishable__MvmJEoNjdwr3K-Nj9PZOA_Xuuh7pOO'

export const supabase = createClient(URL, API_KEY)
