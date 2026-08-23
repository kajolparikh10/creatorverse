import { createClient } from '@supabase/supabase-js'

const URL = 'https://stynssjwvkezitnynwjo.supabase.co'
const API_KEY = 'sb_publishable__TFAKVRWdQbL_5lCgCLVDw_0DK3Gm6u'

export const supabase = createClient(URL, API_KEY)