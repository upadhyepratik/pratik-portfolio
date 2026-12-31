"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FolderOpen,
  Gamepad2,
  LayoutGrid,
  Mail,
  Monitor,
  UserRound,
} from "lucide-react";
import {
  NAV_ITEMS,
  SNAKE_SHORTCUT,
  type NavRouteId,
} from "@/data/navigation";
import { useShell } from "@/components/desktop/ShellContext";

function RailIcon({ id, className }: { id: NavRouteId; className?: string }) {
  switch (id) {
    case "home":
      return <Monitor className={className} strokeWidth={1.8} />;
    case "projects":
      return <FolderOpen className={className} strokeWidth={1.8} />;
    case "articles":
      return <LayoutGrid className={className} strokeWidth={1.8} />;
    case "about":
      return <UserRound className={className} strokeWidth={1.8} />;
    case "contact":
      return <Mail className={className} strokeWidth={1.8} />;
  }
}

const ICON_SURFACE: Record<NavRouteId, string> = {
  home: "var(--icon-home-bg)",
  projects: "var(--icon-projects-bg)",
  articles: "var(--icon-articles-bg)",
  about: "var(--icon-about-bg)",
  contact: "var(--icon-contact-bg)",
};

export function DesktopRail() {
  const pathname = usePathname();
  const { snakeOpen, openSnake } = useShell();

  const isRouteActive = (id: NavRouteId, href: string) => {
    if (id === "home") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      aria-label="Desktop shortcuts"
      className="relative z-10 w-full shrink-0 md:max-h-full md:w-[92px] md:self-start md:overflow-y-auto"
    >
      {/* Desktop vertical shortcut rail (compact to fit short laptop viewports cleanly) */}
      <ul className="hidden list-none flex-col items-center gap-1.5 p-0 md:flex">
        {NAV_ITEMS.map((item) => {
          const active = isRouteActive(item.id, item.href);
          return (
            <li key={item.id} className="w-full">
              <Link
                href={item.href}
                aria-label={item.ariaLabel}
                aria-current={active ? "page" : undefined}
                data-active={active ? "true" : "false"}
                className="os-shortcut group flex flex-col items-center gap-1 rounded-[3px] px-1.5 py-2 text-center"
              >
                <span
                  className="os-icon-badge flex h-9 w-9 items-center justify-center rounded-[3px] group-hover:-translate-y-0.5"
                  style={{ backgroundColor: ICON_SURFACE[item.id] }}
                >
                  <RailIcon id={item.id} className="h-[18px] w-[18px]" />
                </span>
                <span className="os-desktop-label text-[11px] leading-tight font-medium">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}

        <li aria-hidden="true" className="my-0.5 w-9 border-t border-white/25" />

        <li className="w-full">
          <button
            type="button"
            onClick={openSnake}
            aria-label={SNAKE_SHORTCUT.ariaLabel}
            data-active={snakeOpen ? "true" : "false"}
            className="os-shortcut group flex w-full flex-col items-center gap-1 rounded-[3px] px-1.5 py-2 text-center"
          >
            <span
              className="os-icon-badge flex h-9 w-9 items-center justify-center rounded-[3px] group-hover:-translate-y-0.5"
              style={{ backgroundColor: "var(--icon-snake-bg)" }}
            >
              <Gamepad2 className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </span>
            <span className="os-desktop-label text-[11px] leading-tight font-medium">
              {SNAKE_SHORTCUT.label}
            </span>
          </button>
        </li>
      </ul>

      {/* Mobile compact 3×2 shortcut grid */}
      <ul className="grid list-none grid-cols-3 gap-1.5 p-0 md:hidden">
        {NAV_ITEMS.map((item) => {
          const active = isRouteActive(item.id, item.href);
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-label={item.ariaLabel}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-[3px] border px-2 py-1.5 text-[11.5px] font-medium transition-colors ${
                  active
                    ? "border-white/70 bg-black/52 text-white"
                    : "border-white/25 bg-black/32 text-white/95 hover:bg-black/45"
                }`}
              >
                <RailIcon id={item.id} className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{item.mobileLabel}</span>
              </Link>
            </li>
          );
        })}

        <li>
          <button
            type="button"
            onClick={openSnake}
            aria-label={SNAKE_SHORTCUT.ariaLabel}
            className={`flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[3px] border px-2 py-1.5 text-[11.5px] font-medium transition-colors ${
              snakeOpen
                ? "border-[#9BE585] bg-[#1C2819]/90 text-[#E6F4DC]"
                : "border-white/25 bg-black/32 text-white/95 hover:bg-black/45"
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{SNAKE_SHORTCUT.mobileLabel}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
