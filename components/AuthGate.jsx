import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import supabase from "@/services/supabase";
import { signOut } from "@/services/apiAuth";

const PUBLIC_PAGES = ["/", "/reset-password"];
const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

// The database enforces access by itself; this only decides which screen to show.
export default function AuthGate({ children }) {
  const router = useRouter();
  const [auth, setAuth] = useState({ status: "loading" });

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") router.replace("/reset-password");
      if (!session) return setAuth({ status: "signedOut" });
      // Supabase holds a lock during this callback, so the next request has to wait its turn.
      setTimeout(async () => {
        const { data: isAdmin, error } = await supabase.rpc("is_admin");
        setAuth({
          status: error ? "error" : isAdmin ? "admin" : "denied",
          user: session.user,
        });
      });
    });
    return () => data.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one subscription for the app's life
  }, []);

  const isPublic = PUBLIC_PAGES.includes(router.pathname);
  const shouldSignIn = auth.status === "signedOut" && !isPublic;
  const shouldEnter = auth.status === "admin" && router.pathname === "/";

  useEffect(() => {
    if (shouldSignIn) router.replace("/");
    if (shouldEnter) router.replace("/dashboard/pricing");
  }, [shouldSignIn, shouldEnter, router]);

  if (router.pathname !== "/reset-password" && ["denied", "error"].includes(auth.status)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#1B1B2E] p-6 text-center text-gray-200">
        <h1 className="text-xl font-bold">
          {auth.status === "denied" ? "این حساب مدیر نیست" : "بررسی دسترسی ناموفق بود"}
        </h1>
        <p dir="ltr" className="text-sm text-gray-400">
          {auth.user.email}
        </p>
        <p className="max-w-md text-sm leading-7 text-gray-400">
          {auth.status === "denied"
            ? "مالک پروژه باید این حساب را در SQL Editor به جدول admins اضافه کند. راهنما در README است."
            : "مطمئن شوید مایگریشن‌ها روی پایگاه داده اجرا شده‌اند و دوباره تلاش کنید."}
        </p>
        <Button variant="secondary" onClick={signOut}>
          خروج
        </Button>
      </div>
    );
  }

  if (!isPublic && auth.status !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#1B1B2E]">
        <Spinner size="large" />
      </div>
    );
  }

  return <AuthContext.Provider value={auth.user}>{children}</AuthContext.Provider>;
}
