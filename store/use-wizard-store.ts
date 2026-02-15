"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Asset, Language, Marketplace, Ratio, StyleKind } from "@/lib/types";

export interface WizardDraft {
  name: string;
  category: string;
  marketplace: Marketplace;
  ratio: Ratio;
  language: Language;
  assets: Asset[];
  title: string;
  description: string;
  usp: string;
  price: string;
  discount: string;
  brandName: string;
  style: StyleKind;
  palette: string;
  fontPair: string;
}

const defaultDraft: WizardDraft = {
  name: "",
  category: "",
  marketplace: "wb",
  ratio: "4:5",
  language: "ru",
  assets: [],
  title: "",
  description: "",
  usp: "",
  price: "",
  discount: "",
  brandName: "",
  style: "premium",
  palette: "Карбон + Изумруд",
  fontPair: "Manrope + Inter",
};

interface WizardState {
  draft: WizardDraft;
  step: number;
  setStep: (step: number) => void;
  patchDraft: (patch: Partial<WizardDraft>) => void;
  reset: () => void;
}

export const useWizardStore = create<WizardState>()(
  persist(
    (set) => ({
      draft: defaultDraft,
      step: 1,
      setStep: (step) => set({ step }),
      patchDraft: (patch) => set((state) => ({ draft: { ...state.draft, ...patch } })),
      reset: () => set({ draft: defaultDraft, step: 1 }),
    }),
    {
      name: "acm-wizard-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
