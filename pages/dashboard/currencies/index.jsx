import { useQuery } from "@tanstack/react-query";
import Layout from "@/layouts/Layout";
import PageHeader from "@/components/PageHeader";
import QueryState from "@/components/QueryState";
import RateCard from "@/components/pricing/RateCard";
import { Button } from "@/components/ui/button";
import useSave from "@/lib/useSave";
import { getRates } from "@/services/apiCurrencies";
import { syncShop } from "@/services/apiShop";

async function refreshRates() {
  const { rates } = await syncShop({ rates: true });
  const failed = rates.filter(({ error }) => error);
  if (failed.length) throw new Error(failed.map(({ currency, error }) => `${currency}: ${error}`).join(" | "));
}

export default function RatesPage() {
  const query = useQuery({ queryKey: ["rates"], queryFn: getRates });
  const refresh = useSave(refreshRates, { success: "نرخ‌ها به‌روز شدند" });

  return (
    <Layout>
      <main className="p-4 text-gray-200 lg:p-6">
        <PageHeader
          title="نرخ ارز"
          description="نرخ بازار آزاد به تومان. سایت هر ۳۰ دقیقه آن را بررسی می‌کند."
        >
          <Button variant="secondary" onClick={() => refresh.mutate()} disabled={refresh.isPending}>
            {refresh.isPending ? "در حال دریافت…" : "به‌روزرسانی اکنون"}
          </Button>
        </PageHeader>
        <QueryState query={query}>
          {(rates) => (
            <div className="grid gap-6 md:grid-cols-2">
              {rates.map((rate) => (
                <RateCard key={rate.name} rate={rate} />
              ))}
            </div>
          )}
        </QueryState>
      </main>
    </Layout>
  );
}
