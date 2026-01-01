
import { createClient } from 'https://esm.sh/@supabase/supabase-js@^2.39.7';

const supabaseUrl = 'https://gfbuncomxpnbsropdglk.supabase.co';
const supabaseAnonKey = 'sb_publishable_nYexMvIBaJxh1tmsDz0suQ_a7xWZMku';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
