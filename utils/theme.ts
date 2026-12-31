/**
 * Initial theme resolution rules for Pratik OS.
 *
 * Priority:
 *   1. Saved manual override in localStorage (`pratik_os_theme_override`).
 *   2. Time-of-day schedule (04:00–17:59 -> light, 18:00–03:59 -> dark)
 *      combined with OS `prefers-color-scheme` preference.
 *
 * Flip `THEME_CONFLICT_POLICY` to `"os-first"` if you ever prefer OS setting
 * to take priority over local clock hours when no manual override is saved.
 */

export type ThemeMode = "light" | "dark";

export const THEME_OVERRIDE_KEY = "pratik_os_theme_override";

export const THEME_CONFLICT_POLICY: "time-first" | "os-first" = "time-first";

export function getTimeOfDayTheme(date: Date = new Date()): ThemeMode {
  const hour = date.getHours();
  return hour >= 4 && hour < 18 ? "light" : "dark";
}

export function getOsPreferredTheme(): ThemeMode | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getSavedThemeOverride(): ThemeMode | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(THEME_OVERRIDE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

export function resolveInitialTheme(
  conflictPolicy: "time-first" | "os-first" = THEME_CONFLICT_POLICY,
): ThemeMode {
  // Rule A: saved manual user override always wins.
  const override = getSavedThemeOverride();
  if (override) return override;

  // Rule B: combine local clock window with OS preference.
  const timeTheme = getTimeOfDayTheme();
  const osTheme = getOsPreferredTheme();

  if (!osTheme) return timeTheme;
  if (conflictPolicy === "os-first") return osTheme;
  return timeTheme;
}
