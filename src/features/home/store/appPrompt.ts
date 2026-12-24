"use client";

import { create } from "zustand";

type AppPromptState = {
  open: boolean;
  /** True only while an AppPromptHost is mounted (the homepage layouts). Elsewhere the popup is off. */
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  show: () => void;
  hide: () => void;
};

/** Open state of the "Take the ride further" app download popup (one instance per page). */
export const useAppPrompt = create<AppPromptState>()((set) => ({
  open: false,
  enabled: false,
  setEnabled: (enabled) => set(enabled ? { enabled } : { enabled, open: false }),
  show: () => set((s) => (s.enabled ? { open: true } : s)),
  hide: () => set({ open: false }),
}));
