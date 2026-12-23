import supabase from "./supabase";

/** Tells the shop to show the latest prices, and first to fetch new exchange rates if asked. */
export async function syncShop({ rates = false } = {}) {
  const { data } = await supabase.auth.getSession();
  const response = await fetch(`${process.env.NEXT_PUBLIC_SHOP_URL}/api/admin/sync`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${data.session.access_token}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({ rates }),
  });
  if (!response.ok) throw new Error(`سایت با کد ${response.status} پاسخ داد`);
  return response.json();
}
