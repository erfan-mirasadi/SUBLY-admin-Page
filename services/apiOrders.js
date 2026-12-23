import supabase, { rows } from "./supabase";

// Old orders may hold a customer's password, so columns are listed instead of using "*".
export const getOrders = () =>
  rows(
    supabase
      .from("order")
      .select(
        `id, code, created_at, status, payment_status, total_price, customer_name, contact_channel,
         contact, customer_note, admin_note, receipt_reference, receipt_path, receipt_submitted_at,
         payment_confirmed_at, telegram_info, users (name, phone),
         order_items (id, label, plan_id, unit_price, currency, official_price, exchange_rate, cost_toman)`
      )
      .order("created_at", { ascending: false })
      .limit(500)
  );

export const updateOrder = (id, changes) =>
  rows(supabase.from("order").update(changes).eq("id", id));

export const getReceiptUrl = async (path) =>
  (await rows(supabase.storage.from("receipts").createSignedUrl(path, 120))).signedUrl;

export const getInterest = () => {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  return rows(supabase.from("interest_counts").select("event, slug, total").gte("day", since));
};
