
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://sburyjzzcclveksvfiso.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_GvFbwrsZeZpCOkdHeUnD8w_V6qbDs0X';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
