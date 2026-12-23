import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import AuthCard, { AuthField } from "@/components/AuthCard";
import { sendPasswordReset, signIn } from "@/services/apiAuth";

export default function Login() {
  const [isReset, setIsReset] = useState(false);

  const login = useMutation({
    mutationFn: ({ email, password }) => signIn(email, password),
    onError: () => toast.error("ایمیل یا رمز عبور اشتباه است"),
  });
  const reset = useMutation({
    mutationFn: ({ email }) => sendPasswordReset(email),
    onSuccess: () => toast.success("اگر این ایمیل ثبت شده باشد، لینک بازیابی برایش ارسال شد"),
    onError: (error) => toast.error(`ارسال نشد: ${error.message}`),
  });
  const active = isReset ? reset : login;

  return (
    <AuthCard
      title={isReset ? "بازیابی رمز عبور" : "ورود به پنل سابلی"}
      submitLabel={isReset ? "ارسال لینک بازیابی" : "ورود"}
      isPending={active.isPending}
      onSubmit={active.mutate}
      footer={
        <button
          type="button"
          onClick={() => setIsReset(!isReset)}
          className="mt-6 block w-full cursor-pointer text-center text-sm text-gray-300 underline underline-offset-4 hover:text-white"
        >
          {isReset ? "بازگشت به ورود" : "رمز عبور را فراموش کرده‌ام"}
        </button>
      }
    >
      <AuthField label="ایمیل" name="email" type="email" autoComplete="username" />
      {!isReset && (
        <AuthField label="رمز عبور" name="password" type="password" autoComplete="current-password" />
      )}
    </AuthCard>
  );
}
