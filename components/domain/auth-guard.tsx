"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/use-auth-store";
import { Skeleton } from "@/components/ui/skeleton";
import type { UserRole } from "@/lib/types";

interface AuthGuardProps {
  children: React.ReactNode;
  allow?: UserRole[];
}

export function AuthGuard({ children, allow = ["user", "admin"] }: AuthGuardProps) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (!user) {
      router.replace("/auth");
      return;
    }

    if (!allow.includes(user.role)) {
      router.replace("/dashboard");
    }
  }, [allow, router, user]);

  if (!user || !allow.includes(user.role)) {
    return <Skeleton className="mx-auto mt-20 h-40 w-[90%] rounded-2xl" />;
  }

  return <>{children}</>;
}
