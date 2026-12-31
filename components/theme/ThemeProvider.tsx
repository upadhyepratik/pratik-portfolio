"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  THEME_OVERRIDE_KEY,
  getSavedThemeOverride,
  resolveInitialTheme,
  type ThemeMode,
} from "@/utils/theme";

export type { ThemeMode };

const THEME_CHANGE_EVENT = "pratik-os-theme-change";
const TRANSITION_MS = 1300;

let transitionTimer: number | null = null;

interface ThemeContextValue {
  theme: ThemeMode;
  themeLabel: string;
  hasOverride: boolean;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  resetToAuto: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getThemeSnapshot(): ThemeMode {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.dataset.theme;
  return attr === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

function getOverrideSnapshot(): boolean {
  return getSavedThemeOverride() !== null;
}

function getServerOverrideSnapshot(): boolean {
  return false;
}

function triggerAtmosphereTransition(prev: ThemeMode, next: ThemeMode) {
  if (typeof document === "undefined" || prev === next) return;
  const root = document.documentElement;
  if (transitionTimer !== null) {
    window.clearTimeout(transitionTimer);
    transitionTimer = null;
  }
  // Restart keyframes cleanly even when toggled rapidly
  delete root.dataset.transitioning;
  void root.offsetWidth;
  root.dataset.transitioning = next === "dark" ? "to-dark" : "to-light";
  transitionTimer = window.setTimeout(() => {
    delete root.dataset.transitioning;
    transitionTimer = null;
  }, TRANSITION_MS);
}

function applyThemeToDom(next: ThemeMode, persist: boolean, animate = true) {
  if (typeof document !== "undefined") {
    const prev = getThemeSnapshot();
    if (animate && prev !== next) {
      triggerAtmosphereTransition(prev, next);
    }
    document.documentElement.dataset.theme = next;
  }
  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_OVERRIDE_KEY, next);
    } catch {
      // Ignore storage errors in restricted/private contexts
    }
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }
}

function subscribeTheme(onStoreChange: () => void) {
  const handleCustomChange = () => onStoreChange();
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== THEME_OVERRIDE_KEY) return;
    if (event.newValue === "light" || event.newValue === "dark") {
      applyThemeToDom(event.newValue, false, false);
    } else if (event.newValue === null) {
      applyThemeToDom(resolveInitialTheme(), false, false);
    }
    onStoreChange();
  };

  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const handleSystemChange = () => {
    if (!getSavedThemeOverride()) {
      applyThemeToDom(resolveInitialTheme(), false, true);
      onStoreChange();
    }
  };

  window.addEventListener(THEME_CHANGE_EVENT, handleCustomChange);
  window.addEventListener("storage", handleStorage);
  mq.addEventListener("change", handleSystemChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, handleCustomChange);
    window.removeEventListener("storage", handleStorage);
    mq.removeEventListener("change", handleSystemChange);
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const hasOverride = useSyncExternalStore(
    subscribeTheme,
    getOverrideSnapshot,
    getServerOverrideSnapshot,
  );

  const setTheme = useCallback((next: ThemeMode) => {
    applyThemeToDom(next, true, true);
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    applyThemeToDom(current === "light" ? "dark" : "light", true, true);
  }, []);

  const resetToAuto = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(THEME_OVERRIDE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    applyThemeToDom(resolveInitialTheme(), false, true);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      themeLabel: theme === "light" ? "Daylight Blue" : "Midnight Slate",
      hasOverride,
      setTheme,
      toggleTheme,
      resetToAuto,
    }),
    [theme, hasOverride, setTheme, toggleTheme, resetToAuto],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
