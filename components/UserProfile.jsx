import { useAuth } from "@/components/AuthGate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useSave from "@/lib/useSave";
import { updateAccount } from "@/services/apiAuth";

export default function UserProfile() {
  const user = useAuth();
  const save = useSave(updateAccount);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { name, password } = Object.fromEntries(new FormData(form));
    save.mutate(
      { data: { name }, ...(password && { password }) },
      { onSuccess: () => (form.password.value = "") }
    );
  };

  return (
    <section className="max-w-xl rounded-xl border border-white/20 p-6 text-gray-200">
      <h2 className="mb-1 text-lg font-bold">حساب من</h2>
      <p dir="ltr" className="mb-6 text-right text-sm text-gray-400">
        {user.email}
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="flex flex-col gap-2 text-sm">
          نام
          <Input name="name" defaultValue={user.user_metadata.name} />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          رمز عبور جدید (اگر نمی‌خواهید تغییر کند خالی بگذارید)
          <Input name="password" type="password" minLength={10} autoComplete="new-password" dir="ltr" />
        </label>
        <Button type="submit" variant="secondary" disabled={save.isPending}>
          ذخیره
        </Button>
      </form>
    </section>
  );
}
