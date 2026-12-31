"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface ContextMenuState {
  open: boolean;
  x: number;
  y: number;
}

interface ShellContextValue {
  startMenuOpen: boolean;
  setStartMenuOpen: (open: boolean) => void;
  toggleStartMenu: () => void;
  runDialogOpen: boolean;
  openRunDialog: () => void;
  closeRunDialog: () => void;
  snakeOpen: boolean;
  openSnake: () => void;
  closeSnake: () => void;
  contextMenu: ContextMenuState;
  openContextMenu: (x: number, y: number) => void;
  closeContextMenu: () => void;
  allowNativeContextMenuRef: React.RefObject<boolean>;
  enableNextNativeContextMenu: () => void;
  notice: string | null;
  showNotice: (message: string) => void;
  clearNotice: () => void;
  startButtonRef: React.RefObject<HTMLButtonElement | null>;
}

const ShellContext = createContext<ShellContextValue | null>(null);

export function ShellProvider({ children }: { children: ReactNode }) {
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [runDialogOpen, setRunDialogOpen] = useState(false);
  const [snakeOpen, setSnakeOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    open: false,
    x: 0,
    y: 0,
  });
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const startButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const allowNativeContextMenuRef = useRef(false);

  const clearNotice = useCallback(() => {
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = null;
    }
    setNotice(null);
  }, []);

  const showNotice = useCallback((message: string) => {
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    setNotice(message);
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice(null);
      noticeTimerRef.current = null;
    }, 3200);
  }, []);

  const toggleStartMenu = useCallback(() => {
    setContextMenu((prev) => (prev.open ? { ...prev, open: false } : prev));
    setStartMenuOpen((prev) => !prev);
  }, []);

  const openRunDialog = useCallback(() => {
    lastFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setStartMenuOpen(false);
    setContextMenu((prev) => (prev.open ? { ...prev, open: false } : prev));
    setRunDialogOpen(true);
  }, []);

  const closeRunDialog = useCallback(() => {
    setRunDialogOpen(false);
    lastFocusRef.current?.focus();
    lastFocusRef.current = null;
  }, []);

  const openSnake = useCallback(() => {
    lastFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setStartMenuOpen(false);
    setRunDialogOpen(false);
    setContextMenu((prev) => (prev.open ? { ...prev, open: false } : prev));
    setSnakeOpen(true);
  }, []);

  const closeSnake = useCallback(() => {
    setSnakeOpen(false);
    lastFocusRef.current?.focus();
    lastFocusRef.current = null;
  }, []);

  const openContextMenu = useCallback((x: number, y: number) => {
    setStartMenuOpen(false);
    const menuWidth = 264;
    const menuHeight = 205;
    const maxX = Math.max(8, window.innerWidth - menuWidth - 8);
    const maxY = Math.max(8, window.innerHeight - menuHeight - 52);
    setContextMenu({
      open: true,
      x: Math.min(Math.max(8, x), maxX),
      y: Math.min(Math.max(8, y), maxY),
    });
  }, []);

  const closeContextMenu = useCallback(() => {
    setContextMenu((prev) => (prev.open ? { ...prev, open: false } : prev));
  }, []);

  const enableNextNativeContextMenu = useCallback(() => {
    allowNativeContextMenuRef.current = true;
    closeContextMenu();
    showNotice(
      "Browser menu enabled for your next right-click — right-click again to use it",
    );
  }, [closeContextMenu, showNotice]);

  const value = useMemo<ShellContextValue>(
    () => ({
      startMenuOpen,
      setStartMenuOpen,
      toggleStartMenu,
      runDialogOpen,
      openRunDialog,
      closeRunDialog,
      snakeOpen,
      openSnake,
      closeSnake,
      contextMenu,
      openContextMenu,
      closeContextMenu,
      allowNativeContextMenuRef,
      enableNextNativeContextMenu,
      notice,
      showNotice,
      clearNotice,
      startButtonRef,
    }),
    [
      startMenuOpen,
      toggleStartMenu,
      runDialogOpen,
      openRunDialog,
      closeRunDialog,
      snakeOpen,
      openSnake,
      closeSnake,
      contextMenu,
      openContextMenu,
      closeContextMenu,
      enableNextNativeContextMenu,
      notice,
      showNotice,
      clearNotice,
    ],
  );

  return (
    <ShellContext.Provider value={value}>{children}</ShellContext.Provider>
  );
}

export function useShell(): ShellContextValue {
  const ctx = useContext(ShellContext);
  if (!ctx) {
    throw new Error("useShell must be used within ShellProvider");
  }
  return ctx;
}
