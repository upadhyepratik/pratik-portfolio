"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ExternalLink,
  FolderOpen,
  Gamepad2,
  LayoutGrid,
  Mail,
  Monitor,
  Moon,
  RotateCcw,
  Sun,
  Terminal,
  UserRound,
} from "lucide-react";
import { NAV_ITEMS, SNAKE_SHORTCUT, type NavRouteId } from "@/data/navigation";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useShell } from "@/components/desktop/ShellContext";
import { PratikOsMark } from "@/components/shared/OsIcons";
import { SocialIcon } from "@/components/shared/SocialIcons";

function MenuIcon({ id }: { id: NavRouteId }) {
  switch (id) {
    case "home":
      return <Monitor className="h-4 w-4 shrink-0" />;
    case "projects":
      return <FolderOpen className="h-4 w-4 shrink-0" />;
    case "articles":
      return <LayoutGrid className="h-4 w-4 shrink-0" />;
    case "about":
      return <UserRound className="h-4 w-4 shrink-0" />;
    case "contact":
      return <Mail className="h-4 w-4 shrink-0" />;
  }
}

export function StartMenu() {
  const {
    startMenuOpen,
    setStartMenuOpen,
    openRunDialog,
    openSnake,
    startButtonRef,
  } = useShell();
  const { theme, hasOverride, toggleTheme, resetToAuto } = useTheme();
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!startMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setStartMenuOpen(false);
        startButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        !startButtonRef.current?.contains(target)
      ) {
        setStartMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [startMenuOpen, setStartMenuOpen, startButtonRef]);

  if (!startMenuOpen) return null;

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Pratik OS Menu"
      className="os-window fixed bottom-[48px] left-2 z-50 w-[min(392px,calc(100vw-16px))] overflow-hidden rounded-[4px]"
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-3.5 py-3 text-white"
        style={{ background: "var(--menu-header-bg)" }}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-white/30 bg-white/14">
          <PratikOsMark className="h-4.5 w-4.5" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-ui text-sm font-bold">{PROFILE.name}</p>
          <p className="truncate text-[11px] text-white/80">
            {PROFILE.shellName} · {PROFILE.cityShort}
          </p>
        </div>
      </div>

      {/* Two-column body */}
      <div className="grid grid-cols-1 sm:grid-cols-[1.06fr_0.94fr]">
        {/* Destinations in canonical order */}
        <div
          className="p-2"
          style={{ backgroundColor: "var(--surface-inset)" }}
        >
          <p
            className="px-2 pb-1.5 font-mono text-[10px] tracking-[0.08em] uppercase"
            style={{ color: "var(--text-subtle)" }}
          >
            Destinations
          </p>
          <div className="flex flex-col gap-0.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                role="menuitem"
                onClick={() => setStartMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-[2px] px-2.5 py-2 text-xs font-medium transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
              >
                <MenuIcon id={item.id} />
                <div className="min-w-0">
                  <div className="truncate font-ui font-semibold">
                    {item.label}
                  </div>
                  <div className="truncate text-[10.5px] opacity-75">
                    {item.windowTitle}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Connect & Utilities */}
        <div
          className="border-t p-2 sm:border-t-0 sm:border-l"
          style={{
            backgroundColor: "var(--menu-bg)",
            borderColor: "var(--window-border-inner)",
          }}
        >
          <p
            className="px-2 pb-1.5 font-mono text-[10px] tracking-[0.08em] uppercase"
            style={{ color: "var(--text-subtle)" }}
          >
            Connect
          </p>
          <div className="flex flex-col gap-0.5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                onClick={() => setStartMenuOpen(false)}
                className="flex items-center justify-between gap-2 rounded-[2px] px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
              >
                <span className="flex items-center gap-2 font-ui">
                  <SocialIcon id={link.id} className="h-3.5 w-3.5 shrink-0" />
                  <span>{link.label}</span>
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
              </a>
            ))}
          </div>

          <div
            className="my-2 border-t"
            style={{ borderColor: "var(--window-border-inner)" }}
          />

          <button
            type="button"
            role="menuitem"
            onClick={openSnake}
            className="flex w-full items-center gap-2 rounded-[2px] px-2.5 py-1.5 text-left text-xs font-medium transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
          >
            <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
            <span className="font-ui">{SNAKE_SHORTCUT.label}</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={openRunDialog}
            className="flex w-full items-center gap-2 rounded-[2px] px-2.5 py-1.5 text-left text-xs font-medium transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
          >
            <Terminal className="h-3.5 w-3.5 shrink-0" />
            <span className="whitespace-nowrap font-ui">Run Command...</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              toggleTheme();
              setStartMenuOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-[2px] px-2.5 py-1.5 text-left text-xs font-medium transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)]"
          >
            {theme === "light" ? (
              <Moon className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Sun className="h-3.5 w-3.5 shrink-0" />
            )}
            <span className="whitespace-nowrap font-ui">
              {theme === "light" ? "Midnight Slate" : "Daylight Blue"}
            </span>
          </button>

          {hasOverride ? (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                resetToAuto();
                setStartMenuOpen(false);
              }}
              className="flex w-full items-center gap-2 rounded-[2px] px-2.5 py-1.5 text-left text-xs font-medium opacity-85 transition-colors hover:bg-[var(--menu-hover-bg)] hover:text-[var(--menu-hover-text)] hover:opacity-100"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-nowrap font-ui">Auto (Time)</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-between border-t px-3 py-1.5 text-[11px]"
        style={{
          backgroundColor: "var(--status-bg)",
          borderColor: "var(--status-border)",
          color: "var(--text-muted)",
        }}
      >
        <span className="font-mono">{PROFILE.shellName}</span>
        <span>Esc to close</span>
      </div>
    </div>
  );
}
