"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { UserRole } from "@/lib/types";

interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthState {
  user: SessionUser | null;
  onboardingCompleted: boolean;
  login: (input: Omit<SessionUser, "id">) => void;
  logout: () => void;
  completeOnboarding: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      onboardingCompleted: false,
      login: (input) =>
        set(() => ({
          user: {
            id: `user_${Math.random().toString(36).slice(2, 9)}`,
            ...input,
          },
        })),
      logout: () => set({ user: null, onboardingCompleted: false }),
      completeOnboarding: () => set({ onboardingCompleted: true }),
    }),
    {
      name: "acm-auth-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
