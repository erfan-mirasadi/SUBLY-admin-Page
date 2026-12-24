import { useQuery } from "@tanstack/react-query";
import QueryState from "@/components/QueryState";
import { formatNumber } from "@/lib/format";
import { getInterest } from "@/services/apiOrders";

const EVENTS = {
  plan_select: "افزودن به سبد",
  order_start: "استعلام در تلگرام",
  telegram_click: "پیام تلگرام",
  whatsapp_click: "واتساپ",
};

function groupBySlug(counts) {
  const products = {};
  for (const { slug, event, total } of counts) {
    products[slug] ??= { slug, sum: 0 };
    products[slug][event] = (products[slug][event] ?? 0) + total;
    products[slug].sum += total;
  }
  return Object.values(products).sort((a, b) => b.sum - a.sum);
}

export default function InterestTable() {
  const query = useQuery({ queryKey: ["interest"], queryFn: getInterest });
  return (
    <section className="rounded-xl border border-white/20 p-6 text-gray-200">
      <h2 className="mb-1 text-lg font-bold">علاقه مشتری‌ها در ۳۰ روز گذشته</h2>
      <p className="mb-4 text-sm text-gray-400">تعداد کلیک‌ها، بدون هیچ اطلاعات شخصی</p>
      <QueryState query={query}>
        {(counts) =>
          counts.length ? (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="text-gray-400">
                  <tr>
                    <th scope="col" className="p-2 font-medium">محصول</th>
                    {Object.values(EVENTS).map((label) => (
                      <th key={label} scope="col" className="p-2 font-medium">{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {groupBySlug(counts).map((product) => (
                    <tr key={product.slug}>
                      <td className="p-2">{product.slug}</td>
                      {Object.keys(EVENTS).map((event) => (
                        <td key={event} className="p-2">{formatNumber(product[event] ?? 0)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-gray-400">هنوز کلیکی ثبت نشده است.</p>
          )
        }
      </QueryState>
    </section>
  );
}
