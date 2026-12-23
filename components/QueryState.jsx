import { Spinner } from "@/components/ui/spinner";

export default function QueryState({ query, children }) {
  if (query.isPending) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Spinner size="large" />
      </div>
    );
  }
  if (query.isError) {
    return (
      <p role="alert" className="rounded-xl bg-red-500/10 p-4 text-red-200">
        خطا در دریافت اطلاعات: {query.error.message}
      </p>
    );
  }
  return children(query.data);
}
