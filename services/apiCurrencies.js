import supabase, { rows } from "./supabase";

export const getRates = async () => {
  const [currencies, effective] = await Promise.all([
    rows(supabase.from("currencies").select("*").in("name", ["USD", "TRY"]).order("name", { ascending: false })),
    rows(supabase.from("effective_rates").select("*")),
  ]);
  return currencies.map((currency) => ({
    ...currency,
    ...effective.find((rate) => rate.currency === currency.name),
  }));
};

export const setManualRate = (name, manual_price) =>
  rows(
    supabase
      .from("currencies")
      .update({ manual_price, manual_set_at: manual_price && new Date().toISOString() })
      .eq("name", name)
  );
