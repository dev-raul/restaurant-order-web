"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { AuthContextProvider } from "./AuthContext";
import { GlobalContextProvider } from "./GlobalContext";
import { Toaster } from "../components";
import { SessionProvider } from "next-auth/react";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Disables refetch on window focus for all queries
      retry: false,
      staleTime: 1000 * 60 * 5, // 5m
      gcTime: 1000 * 60 * 10, // 10m
    },
  },
});

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <AuthContextProvider>
          <GlobalContextProvider>{children}</GlobalContextProvider>
        </AuthContextProvider>
      </SessionProvider>
      <Toaster position="top-right" richColors closeButton />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
