"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Gamepad2,
  Moon,
  MoreHorizontal,
  RefreshCw,
  Sun,
  Terminal,
} from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useShell } from "@/components/desktop/ShellContext";

export function DesktopContextMenu() {
  const router = useRouter();
  const {
    contextMenu,
    closeContextMenu,
    openRunDialog,
    openSnake,
    enableNextNativeContextMenu,
    showNotice,
  } = useShell();
  const { theme, toggleTheme } = useTheme();
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!contextMenu.open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeContextMenu();
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeContextMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [contextMenu.open, closeContextMenu]);

  if (!contextMenu.open) return null;

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Desktop actions"
      className="os-window fixed z-50 w-64 rounded-[3px] p-1"
      style={{ top: contextMenu.y, left: contextMenu.x }}
    >
      <button
        type="button"
        role="menuitem"
        onClick={() => {
          router.refresh();
          closeContextMenu();
          showNotice("Desktop refreshed.");
        }}
        className="flex w-full items-center gap-2.5 rounded-[2px] px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
      >
        <RefreshCw className="h-3.5 w-3.5 shrink-0" />
        <span className="font-ui">Refresh</span>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          toggleTheme();
          closeContextMenu();
        }}
        className="flex w-full items-center gap-2.5 rounded-[2px] px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
      >
        {theme === "light" ? (
          <Moon className="h-3.5 w-3.5 shrink-0" />
        ) : (
          <Sun className="h-3.5 w-3.5 shrink-0" />
        )}
        <span className="font-ui">
          Switch to {theme === "light" ? "Midnight Slate" : "Daylight Blue"}
        </span>
      </button>

      <div
        className="my-1 border-t"
        style={{ borderColor: "var(--window-border-inner)" }}
      />

      <button
        type="button"
        role="menuitem"
        onClick={openSnake}
        className="flex w-full items-center gap-2.5 rounded-[2px] px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
      >
        <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
        <span className="font-ui">Open LCD Snake</span>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={openRunDialog}
        className="flex w-full items-center gap-2.5 rounded-[2px] px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
      >
        <Terminal className="h-3.5 w-3.5 shrink-0" />
        <span className="font-ui">Run Command...</span>
      </button>

      <div
        className="my-1 border-t"
        style={{ borderColor: "var(--window-border-inner)" }}
      />

      <button
        type="button"
        role="menuitem"
        onClick={enableNextNativeContextMenu}
        className="group flex w-full items-center justify-between gap-2 rounded-[2px] px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <MoreHorizontal className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate font-ui">Show more options</span>
        </span>
        <span
          className="shrink-0 font-mono text-[9.5px] opacity-65 group-hover:opacity-90"
        >
          Shift+RC
        </span>
      </button>
    </div>
  );
}
