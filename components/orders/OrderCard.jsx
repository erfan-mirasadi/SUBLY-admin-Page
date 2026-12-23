import { toast } from "sonner";
import { selectClass } from "@/components/pricing/planStatus";
import { Button } from "@/components/ui/button";
import { formatDateTime, formatNumber, formatToman } from "@/lib/format";
import useSave from "@/lib/useSave";
import { getReceiptUrl, updateOrder } from "@/services/apiOrders";
import { ORDER_STATUSES, PAYMENT_LABELS } from "./orderStatus";

const CONTACT_LINKS = {
  telegram: (contact) => `https://t.me/${/^\+?\d+$/.test(contact) ? international(contact) : contact.replace("@", "")}`,
  whatsapp: (contact) => `https://wa.me/${international(contact).slice(1)}`,
  phone: (contact) => `tel:${contact}`,
};

const international = (phone) =>
  phone.startsWith("0") && !phone.startsWith("00") ? `+98${phone.slice(1)}` : `+${phone.replace(/^(\+|00)/, "")}`;

async function openReceipt(path) {
  // Opened before the request so the browser does not treat it as a pop-up.
  const tab = window.open("", "_blank");
  try {
    tab.location = await getReceiptUrl(path);
  } catch (error) {
    tab.close();
    toast.error(`رسید باز نشد: ${error.message}`);
  }
}

export default function OrderCard({ order }) {
  const save = useSave((changes) => updateOrder(order.id, changes));
  const profit = order.order_items.reduce(
    (sum, item) => sum + (item.cost_toman ? item.unit_price - item.cost_toman : 0),
    0
  );

  const confirmPayment = () => {
    if (!window.confirm("پول واقعا به حساب شما رسیده است؟ سفارش به «در حال انجام» می‌رود.")) return;
    save.mutate({
      payment_status: "paid",
      payment_confirmed_at: new Date().toISOString(),
      status: "processing",
    });
  };

  return (
    <li className="space-y-4 rounded-xl border border-white/15 p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 dir="ltr" className="text-right font-bold">
            {order.code ?? `#${order.id}`}
          </h2>
          <p className="text-xs text-gray-400">{formatDateTime(order.created_at)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-gray-300">
            {PAYMENT_LABELS[order.payment_status] ?? order.payment_status}
          </span>
          <select
            aria-label="وضعیت سفارش"
            value={order.status}
            disabled={save.isPending}
            onChange={(event) => save.mutate({ status: event.target.value })}
            className={selectClass}
          >
            {!ORDER_STATUSES.some(({ value }) => value === order.status) && (
              <option value={order.status}>{order.status}</option>
            )}
            {ORDER_STATUSES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ul className="divide-y divide-white/10 text-sm">
        {order.order_items.map((item) => (
          <li key={item.id} className="flex flex-wrap justify-between gap-2 py-2">
            <span>{item.label ?? `پلن قدیمی ${item.plan_id ?? ""}`}</span>
            <span className="text-gray-400">
              {item.currency && (
                <>
                  <span dir="ltr">
                    {formatNumber(item.official_price)} {item.currency}
                  </span>{" "}
                  با نرخ {formatNumber(item.exchange_rate)}،{" "}
                </>
              )}
              <span className="text-gray-100">{formatToman(item.unit_price)}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <span className="font-bold">جمع: {formatToman(order.total_price)}</span>
        {profit > 0 && <span className="text-emerald-300">سود: {formatToman(profit)}</span>}
        <span>{order.customer_name ?? order.users?.name ?? order.users?.phone ?? "کاربر نامشخص"}</span>
        {order.contact && (
          <a
            dir="ltr"
            href={CONTACT_LINKS[order.contact_channel](order.contact)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C9A2FF] underline underline-offset-4"
          >
            {order.contact}
          </a>
        )}
      </div>
      {order.customer_note && (
        <p className="rounded-lg bg-white/5 p-3 text-sm leading-6">{order.customer_note}</p>
      )}

      {order.receipt_submitted_at && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg bg-white/5 p-3 text-sm">
          <span>رسید در {formatDateTime(order.receipt_submitted_at)}</span>
          {order.receipt_reference && <span dir="ltr">{order.receipt_reference}</span>}
          {order.receipt_path && (
            <Button size="sm" variant="secondary" onClick={() => openReceipt(order.receipt_path)}>
              دیدن فایل
            </Button>
          )}
          {order.payment_status !== "paid" && (
            <Button size="sm" variant="secondary" disabled={save.isPending} onClick={confirmPayment}>
              تایید پرداخت
            </Button>
          )}
        </div>
      )}

      <form
        className="flex items-end gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate({ admin_note: new FormData(event.currentTarget).get("note").trim() || null });
        }}
      >
        <label className="flex flex-1 flex-col gap-2 text-xs text-gray-400">
          یادداشت داخلی (رمز مشتری را ننویسید)
          <input
            name="note"
            defaultValue={order.admin_note ?? ""}
            className="h-9 rounded-md border border-white/20 bg-transparent px-3 text-sm text-gray-100"
          />
        </label>
        <Button type="submit" size="sm" variant="ghost" disabled={save.isPending}>
          ذخیره یادداشت
        </Button>
      </form>
    </li>
  );
}
