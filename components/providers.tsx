"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() =>
    new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 1000,
          refetchOnWindowFocus: false,
          retry: 1,
        },
      },
    }),
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider delayDuration={120}>
          {children}
          <Toaster
            theme="dark"
            richColors
            position="top-right"
            toastOptions={{
              style: {
                border: "1px solid hsl(var(--border))",
                background: "hsl(var(--panel))",
                color: "hsl(var(--foreground))",
              },
            }}
          />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
