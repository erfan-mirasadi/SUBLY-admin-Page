import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/layouts/Layout";
import PageHeader from "@/components/PageHeader";
import QueryState from "@/components/QueryState";
import PlanDialog from "@/components/pricing/PlanDialog";
import PlanRow from "@/components/pricing/PlanRow";
import { PLAN_STATUSES, selectClass } from "@/components/pricing/planStatus";
import { Input } from "@/components/ui/input";
import { getPricing } from "@/services/apiPricing";

const HEADERS = ["محصول", "وضعیت", "قیمت رسمی و تاریخ بررسی", "هزینه تمام‌شده", "کارمزد و مالیات", "قیمت فروش", "سود", ""];

export default function PricingPage() {
  const query = useQuery({ queryKey: ["pricing"], queryFn: getPricing });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("visible");
  const [editing, setEditing] = useState(null);

  const matches = (plan) =>
    (status === "visible" ? plan.status !== "hidden" : plan.status === status) &&
    `${plan.product_title} ${plan.model} ${plan.slug}`.toLowerCase().includes(search.toLowerCase());

  return (
    <Layout>
      <main className="p-4 text-gray-200 lg:p-6">
        <PageHeader
          title="قیمت‌ها"
          description="قیمت فروش از قیمت رسمی، نرخ آزاد ارز و تنظیمات سود حساب می‌شود."
        >
          <Input
            type="search"
            aria-label="جستجوی محصول"
            placeholder="جستجوی محصول"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-48 border-white/20"
          />
          <select
            aria-label="فیلتر وضعیت"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className={selectClass}
          >
            <option value="visible">همه به‌جز پنهان</option>
            {PLAN_STATUSES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </PageHeader>

        <QueryState query={query}>
          {(plans) => (
            <div className="relative overflow-x-auto rounded-xl border border-white/15">
              <table className="w-full text-right text-sm">
                <thead className="bg-[#252134] text-gray-300">
                  <tr>
                    {HEADERS.map((header) => (
                      <th key={header} scope="col" className="p-3 font-medium">
                        {header || <span className="sr-only">ویرایش</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {plans.filter(matches).map((plan) => (
                    <PlanRow key={plan.plan_id} plan={plan} onEdit={() => setEditing(plan)} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </QueryState>
        {editing && <PlanDialog plan={editing} onClose={() => setEditing(null)} />}
      </main>
    </Layout>
  );
}
