import supabase, { rows } from "./supabase";

export const getPricing = async () => {
  const [plans, options, products] = await Promise.all([
    rows(supabase.from("plan_pricing").select("*").order("product_id").order("months").order("entry_id")),
    rows(supabase.from("plan_purchase_options").select("*").order("currency", { ascending: false })),
    rows(supabase.from("product").select("id, markup_pct")),
  ]);
  return plans.map((plan) => ({
    ...plan,
    options: options.filter(({ plan_id }) => plan_id === plan.plan_id),
    product_markup_pct: products.find(({ id }) => id === plan.product_id).markup_pct,
  }));
};

export const updatePlan = (id, changes) =>
  rows(supabase.from("product_plans").update(changes).eq("id", id));

export const updateProductMarkup = (id, markup_pct) =>
  rows(supabase.from("product").update({ markup_pct }).eq("id", id));

export const saveOptions = (options) =>
  rows(supabase.from("plan_purchase_options").upsert(options, { onConflict: "plan_id,currency" }));

export const deleteOption = (planId, currency) =>
  rows(supabase.from("plan_purchase_options").delete().eq("plan_id", planId).eq("currency", currency));

export const getSettings = () => rows(supabase.from("pricing_settings").select("*").single());

export const updateSettings = (changes) =>
  rows(
    supabase
      .from("pricing_settings")
      .update({ ...changes, updated_at: new Date().toISOString() })
      .eq("id", true)
  );
