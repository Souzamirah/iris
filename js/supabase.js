import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://qjrdtcgqzvxywqghdxsq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Dzr5cO4a8VWUXSQxQGFp8A_FuFKQHqq';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);