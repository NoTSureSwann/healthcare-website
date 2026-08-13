import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jofhdkibdtayakvhkcaq.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_4mJC_jSGf1QakhcWW5UwOA_ewi7H_Nx';

export const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
