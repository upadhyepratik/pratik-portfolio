"use client";

import { useEffect, type MouseEvent, type ReactNode } from "react";
import { X } from "lucide-react";
import { Wallpaper } from "@/components/desktop/Wallpaper";
import { DesktopRail } from "@/components/navigation/DesktopRail";
import { Taskbar } from "@/components/desktop/Taskbar";
import { StartMenu } from "@/components/desktop/StartMenu";
import { RunDialog } from "@/components/desktop/RunDialog";
import { DesktopContextMenu } from "@/components/desktop/DesktopContextMenu";
import { SnakeGameDialog } from "@/features/snake/SnakeGameDialog";
import { useShell } from "@/components/desktop/ShellContext";
import { playUiClick } from "@/utils/soundEngine";

export function DesktopShell({ children }: { children: ReactNode }) {
  const {
    openContextMenu,
    closeContextMenu,
    allowNativeContextMenuRef,
    notice,
    clearNotice,
  } = useShell();

  // Global retro mechanical click sound on interactive OS controls
  // (skips the Snake dialog so the game plays only its own distinct sounds).
  useEffect(() => {
    const handleGlobalClick = (event: globalThis.MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("[data-sound-scope='snake']")) return;
      const interactive = target.closest(
        'a, button, [role="tab"], [role="menuitem"]',
      );
      if (interactive) {
        playUiClick();
      }
    };

    document.addEventListener("click", handleGlobalClick, true);
    return () => document.removeEventListener("click", handleGlobalClick, true);
  }, []);

  const handleDesktopContextMenu = (event: MouseEvent<HTMLDivElement>) => {
    // Escape hatch: Shift + Right-Click or one-shot "Show more options"
    if (event.shiftKey || allowNativeContextMenuRef.current) {
      allowNativeContextMenuRef.current = false;
      closeContextMenu();
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea, a, [contenteditable='true']")) {
      return;
    }
    event.preventDefault();
    openContextMenu(event.clientX, event.clientY);
  };

  return (
    <div
      onContextMenu={handleDesktopContextMenu}
      onClick={() => closeContextMenu()}
      className="relative flex min-h-dvh flex-col pb-[44px] md:h-dvh md:overflow-hidden"
    >
      <Wallpaper />

      {/* Viewport-anchored desktop workspace */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-3 p-3 sm:p-4 md:min-h-0 md:flex-row md:items-stretch md:gap-5 md:overflow-hidden md:p-5">
        <DesktopRail />

        <main className="flex min-w-0 flex-1 flex-col items-stretch md:min-h-0 md:overflow-hidden">
          {children}
        </main>
      </div>

      {/* Transient system notice */}
      {notice ? (
        <div
          role="status"
          aria-live="polite"
          className="os-window fixed right-3 bottom-[56px] z-50 flex max-w-sm items-center gap-3 rounded-[3px] px-3 py-2 text-xs"
        >
          <span className="font-ui">{notice}</span>
          <button
            type="button"
            onClick={clearNotice}
            aria-label="Dismiss notification"
            className="opacity-70 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}

      <StartMenu />
      <RunDialog />
      <SnakeGameDialog />
      <DesktopContextMenu />
      <Taskbar />
    </div>
  );
}
