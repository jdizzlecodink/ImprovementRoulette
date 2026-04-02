import 'expo-sqlite/localStorage/install';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gevypshxpckofjhcjxlu.supabase.co';
const supabasePublishableKey = 'sb_publishable_SgWp71Uo44Bqhz6bSV-Rdg_DdSlZ9sf';

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
    auth: {
        //storage: localStorage, //db?
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});
