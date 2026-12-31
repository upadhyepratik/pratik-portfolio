"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Gamepad2, Moon, Sun, Terminal } from "lucide-react";
import { getNavItemByPathname } from "@/data/navigation";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useShell } from "@/components/desktop/ShellContext";
import { PratikOsMark } from "@/components/shared/OsIcons";

export function Taskbar() {
  const pathname = usePathname();
  const activeItem = getNavItemByPathname(pathname);
  const { theme, toggleTheme } = useTheme();
  const {
    startMenuOpen,
    toggleStartMenu,
    openRunDialog,
    openSnake,
    snakeOpen,
    startButtonRef,
  } = useShell();

  const [clockText, setClockText] = useState<string>("--:--");
  const clickCountRef = useRef(0);
  const clickResetRef = useRef<number | null>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockText(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    };

    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (clickResetRef.current !== null) {
        window.clearTimeout(clickResetRef.current);
      }
    };
  }, []);

  const handleClockClick = () => {
    clickCountRef.current += 1;
    if (clickResetRef.current !== null) {
      window.clearTimeout(clickResetRef.current);
    }
    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      openSnake();
      return;
    }
    clickResetRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
      clickResetRef.current = null;
    }, 650);
  };

  return (
    <footer
      aria-label="Pratik OS Taskbar"
      className="os-taskbar fixed right-0 bottom-0 left-0 z-40 flex h-[44px] items-stretch justify-between select-none"
    >
      {/* Left: Menu + Run + Active Window Tab */}
      <div className="flex min-w-0 flex-1 items-center gap-1.5 px-1.5">
        <button
          ref={startButtonRef}
          type="button"
          onClick={toggleStartMenu}
          aria-expanded={startMenuOpen}
          aria-haspopup="menu"
          className="os-start-btn flex h-[32px] shrink-0 items-center gap-2 rounded-[3px] px-3 text-[13px] font-bold tracking-[0.01em]"
        >
          <PratikOsMark className="h-4 w-4 text-white" />
          <span>Menu</span>
        </button>

        <button
          type="button"
          onClick={openRunDialog}
          aria-label="Open Run command dialog"
          title="Run command"
          className="hidden h-[30px] items-center gap-1.5 rounded-[2px] border border-white/20 bg-white/10 px-2.5 text-[11.5px] font-medium text-white transition-colors hover:bg-white/20 sm:inline-flex"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>Run</span>
        </button>

        <div
          aria-current="page"
          className="ml-1 flex h-[30px] min-w-0 max-w-[230px] items-center gap-2 rounded-[2px] border border-white/25 bg-white/16 px-2.5 text-[12px] font-medium text-white"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
          <span className="truncate">{activeItem.windowTitle}</span>
        </div>

        {snakeOpen ? (
          <div className="hidden h-[30px] items-center gap-1.5 rounded-[2px] border border-[#9BE585]/60 bg-[#1B2B18]/80 px-2.5 text-[11.5px] font-medium text-[#E6F4DC] md:inline-flex">
            <Gamepad2 className="h-3.5 w-3.5" />
            <span>Snake</span>
          </div>
        ) : null}
      </div>

      {/* Right: System tray */}
      <div className="os-tray flex shrink-0 items-center gap-1 px-2">
        <button
          type="button"
          onClick={openSnake}
          aria-label="Open LCD Snake game"
          title="LCD Snake"
          className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-[2px] text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          <Gamepad2 className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch theme (currently ${theme === "light" ? "Daylight Blue" : "Midnight Slate"})`}
          title={
            theme === "light"
              ? "Switch to Midnight Slate"
              : "Switch to Daylight Blue"
          }
          className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-[2px] text-white/90 transition-colors hover:bg-white/15 hover:text-white"
        >
          {theme === "light" ? (
            <Moon className="h-3.5 w-3.5" />
          ) : (
            <Sun className="h-3.5 w-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={handleClockClick}
          aria-label={`System clock ${clockText}`}
          title="Local time"
          className="rounded-[2px] px-2 py-1 font-mono text-[11.5px] font-medium text-white tabular-nums transition-colors hover:bg-white/12"
        >
          {clockText}
        </button>
      </div>
    </footer>
  );
}
