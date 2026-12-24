import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { formatPeriod } from "@/lib/format";
import useSave from "@/lib/useSave";
import {
  deleteOption,
  saveOptions,
  updatePlan,
  updateProductMarkup,
} from "@/services/apiPricing";
import OptionFields from "./OptionFields";

const CURRENCIES = ["USD", "TRY"];
const numberOrNull = (value) => (value === "" ? null : Number(value));

async function savePlan({ plan, values }) {
  const options = CURRENCIES.filter((currency) => values[`${currency}.price`]).map((currency) => ({
    plan_id: plan.plan_id,
    currency,
    price: Number(values[`${currency}.price`]),
    tax_pct: Number(values[`${currency}.tax_pct`]),
    is_eligible: values[`${currency}.is_eligible`] === "on",
    source_url: values[`${currency}.source_url`],
    verified_at: values[`${currency}.verified_at`],
    note: values[`${currency}.note`] || null,
  }));
  const removed = plan.options.filter(
    (saved) => !options.some((option) => option.currency === saved.currency)
  );

  if (options.length) await saveOptions(options);
  await Promise.all([
    ...removed.map(({ currency }) => deleteOption(plan.plan_id, currency)),
    updateProductMarkup(plan.product_id, numberOrNull(values.product_markup)),
    updatePlan(plan.plan_id, {
      markup_pct: numberOrNull(values.markup_pct),
      price_override: numberOrNull(values.price_override),
      state: values.discount ? "outlet" : null,
      discount_price: numberOrNull(values.discount),
    }),
  ]);
}

export default function PlanDialog({ plan, onClose }) {
  const save = useSave(savePlan, { isPublic: true, onSaved: onClose });

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        dir="rtl"
        className="max-h-[90dvh] overflow-y-auto border-white/20 bg-[#1B1B2E] text-gray-100 sm:max-w-2xl"
      >
        <DialogTitle className="pr-8 text-right leading-7">
          {plan.product_title}، {plan.model}، {formatPeriod(plan.months)}
        </DialogTitle>
        <DialogDescription className="pr-8 text-right text-gray-400">
          از بین قیمت‌های «قابل خرید برای مشتری»، ارزان‌ترین به تومان انتخاب می‌شود.
        </DialogDescription>
        <form
          className="space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            const values = Object.fromEntries(new FormData(event.currentTarget));
            save.mutate({ plan, values });
          }}
        >
          {CURRENCIES.map((currency) => (
            <OptionFields
              key={currency}
              currency={currency}
              option={plan.options.find((option) => option.currency === currency)}
            />
          ))}
          <fieldset className="grid items-end gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              درصد سود این پلن
              <Input name="markup_pct" type="number" min="0" step="0.01" dir="ltr" defaultValue={plan.plan_markup_pct ?? ""} placeholder="پیش‌فرض" />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              درصد سود کل محصول
              <Input name="product_markup" type="number" min="0" step="0.01" dir="ltr" defaultValue={plan.product_markup_pct ?? ""} placeholder="پیش‌فرض" />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              قیمت دستی (تومان)
              <Input name="price_override" type="number" min="1" step="1" dir="ltr" defaultValue={plan.price_override ?? ""} placeholder="خودکار" />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              مبلغ تخفیف (تومان)
              <Input name="discount" type="number" min="1" max={plan.list_price ?? undefined} step="1" dir="ltr" defaultValue={plan.discount_toman ?? ""} placeholder="بدون تخفیف" />
            </label>
          </fieldset>
          <Button type="submit" variant="secondary" disabled={save.isPending}>
            ذخیره
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
