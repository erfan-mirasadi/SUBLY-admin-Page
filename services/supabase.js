import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_KEY
);

export default supabase;

export async function rows(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}
