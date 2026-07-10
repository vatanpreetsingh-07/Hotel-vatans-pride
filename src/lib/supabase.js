import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://xhhuhwsewgcnpqnnynmy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_XJjWhlHnUhs_qTN-9UFjkQ_y00JR5Af";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
