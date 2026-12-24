import { Button } from "@/components/ui/button";
import { formatDate, formatNumber, formatPeriod, formatToman } from "@/lib/format";
import useSave from "@/lib/useSave";
import { updatePlan } from "@/services/apiPricing";
import { PLAN_STATUSES, selectClass } from "./planStatus";

export default function PlanRow({ plan, onEdit }) {
  const saveStatus = useSave((status) => updatePlan(plan.plan_id, { status }), { isPublic: true });
  const isBlocked = plan.status === "available" && !plan.is_sellable;

  return (
    <tr className="align-top hover:bg-white/5">
      <td className="min-w-48 p-3">
        <p className="font-medium">{plan.product_title}</p>
        <p className="text-xs text-gray-400">
          {plan.model}، {formatPeriod(plan.months)}
        </p>
      </td>
      <td className="p-3">
        <select
          aria-label={`وضعیت ${plan.product_title} ${plan.model}`}
          value={plan.status}
          disabled={saveStatus.isPending}
          onChange={(event) => saveStatus.mutate(event.target.value)}
          className={selectClass}
        >
          {PLAN_STATUSES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {isBlocked && (
          <p className="mt-1 max-w-40 text-xs text-amber-300">
            هنوز فروخته نمی‌شود: {plan.option_id ? "نرخ ارز قدیمی است" : "قیمت رسمی قابل استفاده ندارد"}
          </p>
        )}
      </td>
      <td className="space-y-2 p-3 whitespace-nowrap">
        {plan.options.map((option) => (
          <div key={option.currency} className={option.is_eligible ? "" : "text-gray-400"}>
            <a
              dir="ltr"
              href={option.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/30 underline-offset-4 hover:text-[#C9A2FF]"
            >
              {formatNumber(option.price)} {option.currency}
            </a>
            <p className="text-xs text-gray-400">
              {formatDate(option.verified_at)}
              {!option.is_eligible && "، فقط مقایسه"}
            </p>
          </div>
        ))}
        {!plan.options.length && <span className="text-gray-400">بدون قیمت رسمی</span>}
      </td>
      <td className="p-3 whitespace-nowrap">{formatToman(plan.cost_toman)}</td>
      <td className="p-3 whitespace-nowrap">
        {plan.currency ? formatToman(plan.fee_toman + plan.tax_toman) : "-"}
      </td>
      <td className="p-3 font-bold whitespace-nowrap">
        {plan.list_price > plan.selling_price && (
          <s className="block text-xs font-normal text-gray-400">{formatToman(plan.list_price)}</s>
        )}
        {formatToman(plan.selling_price)}
        {plan.price_override && <p className="text-xs font-normal text-amber-300">قیمت دستی</p>}
      </td>
      <td className="p-3 whitespace-nowrap">
        <span className={plan.profit_toman == null ? "" : plan.profit_toman < 0 ? "text-red-300" : "text-emerald-300"}>
          {formatToman(plan.profit_toman)}
        </span>
        {plan.profit_pct != null && (
          <p className="text-xs text-gray-400">{formatNumber(plan.profit_pct)}٪</p>
        )}
      </td>
      <td className="p-3">
        <Button size="sm" variant="secondary" onClick={onEdit}>
          ویرایش
        </Button>
      </td>
    </tr>
  );
}
