import { createClient } from "@supabase/supabase-js";
import { env } from "../config/env.js";

// Client used by services — respects RLS policies
export const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY);

// Admin client bypasses RLS — only use in services, never in public controllers
export const supabaseAdmin = createClient(
  env.SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY
);
