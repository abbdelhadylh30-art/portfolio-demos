"use client";

import { create } from "zustand";

/** Muscle Temple Club — shared UI state (which branch the schedule shows) */
type UiState = {
  scheduleBranch: string;
  setScheduleBranch: (slug: string) => void;
};

export const useUiStore = create<UiState>((set) => ({
  scheduleBranch: "nasr-city",
  setScheduleBranch: (slug) => set({ scheduleBranch: slug }),
}));
