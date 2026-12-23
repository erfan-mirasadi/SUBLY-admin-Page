import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/layouts/Layout";
import PageHeader from "@/components/PageHeader";
import QueryState from "@/components/QueryState";
import OrderCard from "@/components/orders/OrderCard";
import { ORDER_STATUSES } from "@/components/orders/orderStatus";
import { selectClass } from "@/components/pricing/planStatus";
import { Input } from "@/components/ui/input";
import { getOrders } from "@/services/apiOrders";

export default function OrdersPage() {
  const query = useQuery({ queryKey: ["orders"], queryFn: getOrders });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const matches = (order) =>
    (!status || order.status === status) &&
    [order.code, order.id, order.customer_name, order.contact, order.users?.phone]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

  return (
    <Layout>
      <main className="p-4 text-gray-200 lg:p-6">
        <PageHeader title="سفارش‌ها">
          <Input
            type="search"
            aria-label="جستجوی سفارش"
            placeholder="کد، نام یا شماره"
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
            <option value="">همه وضعیت‌ها</option>
            {ORDER_STATUSES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </PageHeader>
        <QueryState query={query}>
          {(orders) => {
            const visible = orders.filter(matches);
            return visible.length ? (
              <ul className="space-y-4">
                {visible.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </ul>
            ) : (
              <p className="py-16 text-center text-gray-400">سفارشی پیدا نشد.</p>
            );
          }}
        </QueryState>
      </main>
    </Layout>
  );
}
