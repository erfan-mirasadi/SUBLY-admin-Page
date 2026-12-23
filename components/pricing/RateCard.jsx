import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDateTime, formatToman } from "@/lib/format";
import useSave from "@/lib/useSave";
import { setManualRate } from "@/services/apiCurrencies";

const names = { USD: "دلار آمریکا", TRY: "لیر ترکیه" };

export default function RateCard({ rate }) {
  const save = useSave((price) => setManualRate(rate.name, price), { isPublic: true });
  const details = [
    ["منبع", rate.source ?? "-"],
    ["زمان اعلام در منبع", formatDateTime(rate.quoted_at)],
    ["آخرین بررسی موفق", formatDateTime(rate.checked_at)],
    ["نرخ خودکار", formatToman(rate.price)],
  ];

  return (
    <section className="space-y-5 rounded-xl border border-white/15 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm text-gray-400">{names[rate.name]}</h2>
          <p className="mt-1 text-2xl font-bold">{formatToman(rate.rate)}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            rate.is_fresh ? "bg-emerald-500/15 text-emerald-300" : "bg-red-500/15 text-red-300"
          }`}
        >
          {rate.is_manual ? "دستی، " : ""}
          {rate.is_fresh ? "معتبر" : "قدیمی، قیمت‌ها در سایت دیده نمی‌شوند"}
        </span>
      </div>
      <dl className="grid grid-cols-2 gap-3 text-sm">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-gray-400">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {rate.last_error && (
        <p role="alert" className="rounded-lg bg-amber-500/10 p-3 text-sm leading-6 text-amber-200">
          آخرین تلاش ناموفق ({formatDateTime(rate.last_error_at)}): {rate.last_error}
        </p>
      )}
      <form
        className="flex items-end gap-2 border-t border-white/10 pt-4"
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate(Number(new FormData(event.currentTarget).get("price")));
        }}
      >
        <label className="flex flex-1 flex-col gap-2 text-sm">
          نرخ دستی (تومان)
          <Input
            key={rate.manual_price}
            name="price"
            type="number"
            min="1"
            step="1"
            dir="ltr"
            required
            defaultValue={rate.manual_price ?? ""}
          />
        </label>
        <Button type="submit" variant="secondary" disabled={save.isPending}>
          ثبت
        </Button>
        {rate.is_manual && (
          <Button type="button" variant="ghost" disabled={save.isPending} onClick={() => save.mutate(null)}>
            بازگشت به خودکار
          </Button>
        )}
      </form>
    </section>
  );
}
