import { Spinner } from "@/components/ui/spinner";

const field =
  "block w-full rounded-3xl border border-gray-400 bg-transparent px-4 py-3 text-[#f5f5f5] focus:outline-none focus:ring-1 focus:ring-white/60";

export function AuthField({ label, ...props }) {
  return (
    <label className="flex flex-col gap-2 text-sm text-gray-300">
      {label}
      <input dir="ltr" required className={field} {...props} />
    </label>
  );
}

export default function AuthCard({ title, submitLabel, isPending, onSubmit, children, footer }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(Object.fromEntries(new FormData(event.currentTarget)));
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border-2 border-white/45 p-8 shadow-2xl backdrop-blur-md">
        <h1 className="mb-8 text-center text-xl text-white">{title}</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          {children}
          <button
            type="submit"
            disabled={isPending}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#f5f5f5]/50 bg-[#f5f5f5]/20 px-6 py-3 text-[#f5f5f5] transition-colors hover:bg-[#f5f5f5]/40 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending && <Spinner size="small" />}
            {submitLabel}
          </button>
        </form>
        {footer}
      </div>
    </div>
  );
}
