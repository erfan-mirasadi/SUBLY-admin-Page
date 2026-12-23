import "@/styles/globals.css";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import AuthGate from "@/components/AuthGate";

export default function App({ Component, pageProps }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <AuthGate>
        <Component {...pageProps} />
      </AuthGate>
      <Toaster richColors position="top-center" dir="rtl" />
    </QueryClientProvider>
  );
}
