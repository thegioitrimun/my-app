import { supabase } from "../db/supabase.js";

export const checkDbHealth = async (): Promise<boolean> => {
  const { error } = await supabase.from("pg_catalog.pg_tables").select("tablename").limit(1);
  return !error;
};
