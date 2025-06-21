"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";

interface QueryProviderProps {
  children: ReactNode;
}

export const QueryProvider = ({ children }: QueryProviderProps) => {
  const queryClient = new QueryClient({
    // defaultOptions: {
    //   queries: {
    //     staleTime: 1000 * 60, // 1 menit
    //     refetchOnWindowFocus: false,
    //     retry: 1,
    //   },
    //   mutations: {
    //     retry: 1,
    //   },
    // },
  });

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
