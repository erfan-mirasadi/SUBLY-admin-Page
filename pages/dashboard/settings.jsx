import { useQuery } from "@tanstack/react-query";
import Layout from "@/layouts/Layout";
import PageHeader from "@/components/PageHeader";
import QueryState from "@/components/QueryState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useSave from "@/lib/useSave";
import { getSettings, updateSettings } from "@/services/apiPricing";

const NUMBER_FIELDS = [
  { name: "markup_pct", label: "درصد سود پیش‌فرض", step: "0.01", min: 0 },
  { name: "buffer_pct", label: "درصد حاشیه نوسان ارز", step: "0.01", min: 0 },
  { name: "payment_fee_pct", label: "کارمزد پرداخت (٪)", step: "0.01", min: 0 },
  { name: "payment_fee_toman", label: "کارمزد پرداخت ثابت (تومان)", step: "1", min: 0 },
  { name: "min_profit_toman", label: "حداقل سود هر فروش (تومان)", step: "1", min: 0 },
  { name: "rounding_toman", label: "رند کردن رو به بالا (تومان)", step: "1", min: 1 },
  { name: "max_rate_age_hours", label: "پنهان شدن قیمت‌ها وقتی از اعلام نرخ در منبع گذشته باشد (ساعت)", step: "1", min: 1 },
  { name: "max_rate_change_pct", label: "بیشترین تغییر نرخ بدون تایید منبع دوم (٪)", step: "0.1", min: 0.1 },
];

function SettingsForm({ settings }) {
  const save = useSave(updateSettings, { isPublic: true });

  const handleSubmit = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const isEnabled = values.payment_enabled === "on";
    if (
      isEnabled &&
      !settings.payment_enabled &&
      !window.confirm("راهنمای پرداخت به مشتری‌های سفارش‌های تاییدشده نشان داده می‌شود. فعال شود؟")
    ) {
      return;
    }
    save.mutate({
      ...Object.fromEntries(NUMBER_FIELDS.map(({ name }) => [name, Number(values[name])])),
      payment_instructions: values.payment_instructions.trim() || null,
      payment_enabled: isEnabled,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
      <fieldset className="grid gap-5 rounded-xl border border-white/15 p-5 sm:grid-cols-2">
        <legend className="px-2 font-bold">قیمت‌گذاری</legend>
        {NUMBER_FIELDS.map(({ name, label, ...limits }) => (
          <label key={name} className="flex flex-col justify-end gap-2 text-sm">
            {label}
            <Input name={name} type="number" dir="ltr" required defaultValue={settings[name]} {...limits} />
          </label>
        ))}
      </fieldset>
      <fieldset className="space-y-4 rounded-xl border border-white/15 p-5">
        <legend className="px-2 font-bold">پرداخت دستی</legend>
        <label className="flex flex-col gap-2 text-sm">
          راهنمای پرداخت که مشتری می‌بیند
          <textarea
            name="payment_instructions"
            rows={6}
            defaultValue={settings.payment_instructions ?? ""}
            className="rounded-md border border-white/20 bg-transparent p-3 leading-7"
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            name="payment_enabled"
            type="checkbox"
            defaultChecked={settings.payment_enabled}
            className="size-4 accent-[#AC6AFF]"
          />
          نمایش راهنمای پرداخت برای سفارش‌های «آماده پرداخت»
        </label>
        <p className="text-xs leading-6 text-gray-400">
          تا این گزینه خاموش است، هیچ مشتری راهنمای پرداخت نمی‌بیند و رسید هم پذیرفته نمی‌شود.
        </p>
      </fieldset>
      <Button type="submit" variant="secondary" disabled={save.isPending}>
        ذخیره تنظیمات
      </Button>
    </form>
  );
}

export default function SettingsPage() {
  const query = useQuery({ queryKey: ["settings"], queryFn: getSettings });
  return (
    <Layout>
      <main className="p-4 text-gray-200 lg:p-6">
        <PageHeader title="تنظیمات" />
        <QueryState query={query}>{(settings) => <SettingsForm settings={settings} />}</QueryState>
      </main>
    </Layout>
  );
}
