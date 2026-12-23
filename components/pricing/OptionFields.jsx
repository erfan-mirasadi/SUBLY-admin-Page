import { useState } from "react";
import { Input } from "@/components/ui/input";

const labels = { USD: "قیمت دلاری", TRY: "قیمت لیری (ترکیه)" };

export default function OptionFields({ currency, option }) {
  const [price, setPrice] = useState(option?.price ?? "");
  const isUsed = price !== "";
  const name = (field) => `${currency}.${field}`;

  return (
    <fieldset className="space-y-4 rounded-xl border border-white/15 p-4">
      <legend className="px-2 text-sm font-bold">{labels[currency]}</legend>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm">
          قیمت سایت رسمی
          <Input
            name={name("price")}
            type="number"
            min="0.01"
            step="0.01"
            dir="ltr"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="ندارد"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          مالیات اضافه (٪)
          <Input name={name("tax_pct")} type="number" min="0" step="0.01" dir="ltr" defaultValue={option?.tax_pct ?? 0} required={isUsed} />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          تاریخ بررسی
          <Input name={name("verified_at")} type="date" dir="ltr" defaultValue={option?.verified_at} required={isUsed} />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm">
        نشانی منبع رسمی
        <Input name={name("source_url")} type="url" dir="ltr" defaultValue={option?.source_url} required={isUsed} />
      </label>
      <label className="flex flex-col gap-2 text-sm">
        یادداشت داخلی
        <Input name={name("note")} dir="auto" defaultValue={option?.note ?? ""} />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input name={name("is_eligible")} type="checkbox" defaultChecked={option?.is_eligible ?? false} className="size-4 accent-[#AC6AFF]" />
        قابل خرید برای مشتری (کشور حساب و شرایط سرویس اجازه می‌دهد)
      </label>
    </fieldset>
  );
}
