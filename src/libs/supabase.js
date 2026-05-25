/*
  🔥 IMPORT SUPABASE
*/
import { createClient } from "@supabase/supabase-js";

/*
  🔥 URL SUPABASE
  Ambil dari:
  Project Settings → API
*/
const supabaseUrl =
  "https://piqdfucrvgkvovmswdiw.supabase.co";

/*
  🔥 API KEY SUPABASE
*/
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpcWRmdWNydmdrdm92bXN3ZGl3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2MDg3MDIsImV4cCI6MjA5NTE4NDcwMn0.BxI34FeRLq0btcBsWiClziK_QrjHgzuMMLvWmTZgn6Q";

/*
  🔥 MEMBUAT CLIENT SUPABASE
*/
export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);