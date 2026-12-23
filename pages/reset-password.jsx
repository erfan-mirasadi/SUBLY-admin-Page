import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { toast } from "sonner";
import AuthCard, { AuthField } from "@/components/AuthCard";
import LoginLayout from "@/layouts/LoginLayout";
import { updateAccount } from "@/services/apiAuth";

export default function ResetPassword() {
  const router = useRouter();
  const save = useMutation({
    mutationFn: async ({ password, confirmation }) => {
      if (password !== confirmation) throw new Error("رمز عبور و تکرار آن یکسان نیستند");
      await updateAccount({ password });
    },
    onSuccess: () => {
      toast.success("رمز عبور تغییر کرد");
      router.replace("/dashboard/pricing");
    },
    onError: (error) =>
      toast.error(
        error.message.includes("session missing")
          ? "لینک بازیابی منقضی شده است. یک لینک تازه بگیرید."
          : error.message
      ),
  });

  return (
    <LoginLayout>
      <AuthCard
        title="رمز عبور جدید"
        submitLabel="ذخیره رمز عبور"
        isPending={save.isPending}
        onSubmit={save.mutate}
      >
        <AuthField label="رمز عبور جدید (حداقل ۱۰ نویسه)" name="password" type="password" minLength={10} autoComplete="new-password" />
        <AuthField label="تکرار رمز عبور" name="confirmation" type="password" minLength={10} autoComplete="new-password" />
      </AuthCard>
    </LoginLayout>
  );
}
