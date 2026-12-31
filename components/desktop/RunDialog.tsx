"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Terminal, X } from "lucide-react";
import { SNAKE_COMMANDS } from "@/data/navigation";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useShell } from "@/components/desktop/ShellContext";

export function RunDialog() {
  const router = useRouter();
  const { runDialogOpen, closeRunDialog, showNotice, openSnake } = useShell();
  const { toggleTheme } = useTheme();
  const [command, setCommand] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!runDialogOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeRunDialog();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [runDialogOpen, closeRunDialog]);

  if (!runDialogOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = command.trim().toLowerCase();
    setError(null);

    if (!cleaned) {
      setError("Enter a destination or command.");
      return;
    }

    if (SNAKE_COMMANDS.has(cleaned)) {
      setCommand("");
      openSnake();
      return;
    }

    if (cleaned === "projects" || cleaned === "explorer") {
      setCommand("");
      closeRunDialog();
      router.push("/projects");
      return;
    }
    if (cleaned === "articles" || cleaned === "tiles") {
      setCommand("");
      closeRunDialog();
      router.push("/articles");
      return;
    }
    if (cleaned === "about" || cleaned === "system") {
      setCommand("");
      closeRunDialog();
      router.push("/about");
      return;
    }
    if (cleaned === "contact" || cleaned === "mail") {
      setCommand("");
      closeRunDialog();
      router.push("/contact");
      return;
    }
    if (cleaned === "home" || cleaned === "desktop" || cleaned === "this pc") {
      setCommand("");
      closeRunDialog();
      router.push("/");
      return;
    }
    if (cleaned === "ver" || cleaned === "version") {
      setCommand("");
      closeRunDialog();
      showNotice("Build record: Upadhye OS v2.0");
      return;
    }
    if (cleaned === "theme") {
      toggleTheme();
      setCommand("");
      closeRunDialog();
      showNotice("Display theme updated.");
      return;
    }

    setError(
      `Unknown command "${command.trim()}". Try: home, projects, articles, about, contact, theme, or snake.`,
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/42 p-4"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) closeRunDialog();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="run-dialog-title"
        className="os-window w-full max-w-md overflow-hidden rounded-[4px]"
      >
        <div className="os-titlebar flex h-9 items-center justify-between px-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4" />
            <h2 id="run-dialog-title" className="text-[13px] font-bold">
              Run
            </h2>
          </div>
          <button
            type="button"
            onClick={closeRunDialog}
            aria-label="Close Run dialog"
            className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-white/30 text-white"
            style={{ backgroundColor: "var(--titlebar-close-bg)" }}
          >
            <X className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-4">
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Open a Pratik OS destination or utility directly. Try{" "}
            <code className="font-mono">home</code>,{" "}
            <code className="font-mono">projects</code>,{" "}
            <code className="font-mono">articles</code>,{" "}
            <code className="font-mono">about</code>,{" "}
            <code className="font-mono">contact</code>,{" "}
            <code className="font-mono">theme</code>, or{" "}
            <code className="font-mono">snake</code>.
          </p>

          <div className="space-y-1.5">
            <label
              htmlFor="run-command-input"
              className="block font-ui text-xs font-semibold"
            >
              Open:
            </label>
            <input
              ref={inputRef}
              id="run-command-input"
              type="text"
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              placeholder="e.g. snake"
              autoComplete="off"
              className="os-surface w-full rounded-[2px] px-2.5 py-1.5 font-mono text-xs"
              style={{ color: "var(--text-main)" }}
            />
            {error ? (
              <p role="alert" className="text-[11px] text-red-500">
                {error}
              </p>
            ) : null}
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={closeRunDialog}
              className="os-btn rounded-[2px] px-3.5 py-1.5 text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="os-btn-primary rounded-[2px] px-4 py-1.5 text-xs font-semibold"
            >
              OK
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
