"use client";

import { useEffect, type MouseEvent, type ReactNode } from "react";
import { useAppPrompt } from "../store/appPrompt";
import { AppDownloadModal } from "./AppDownloadModal";

/**
 * Mount once per page; renders the shared app download popup.
 * Only the homepage layout mounts it, so the popup exists on the home page versions alone.
 */
export function AppPromptHost() {
  const open = useAppPrompt((s) => s.open);
  const hide = useAppPrompt((s) => s.hide);
  const setEnabled = useAppPrompt((s) => s.setEnabled);

  useEffect(() => {
    setEnabled(true);
    return () => setEnabled(false);
  }, [setEnabled]);

  return <AppDownloadModal open={open} onClose={hide} />;
}

/**
 * On the home page versions, any link clicked inside opens the app download popup instead of navigating.
 * Elsewhere (no AppPromptHost mounted) links navigate normally.
 * Modified clicks (new tab / window) always follow the link.
 */
export function AppPromptZone({ children, className }: { children: ReactNode; className?: string }) {
  const show = useAppPrompt((s) => s.show);
  const enabled = useAppPrompt((s) => s.enabled);

  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (!(e.target as Element).closest("a[href]")) return;
    e.preventDefault();
    e.stopPropagation();
    show();
  };

  return (
    <div onClickCapture={onClickCapture} className={className}>
      {children}
    </div>
  );
}
