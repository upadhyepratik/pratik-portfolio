"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Minus, Square, X, Minimize2 } from "lucide-react";

interface WindowFrameProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  toolbar?: ReactNode;
  statusBar?: ReactNode;
  closeHref?: string;
  maxWidthClassName?: string;
  className?: string;
  bodyClassName?: string;
}

export function WindowFrame({
  title,
  icon,
  children,
  toolbar,
  statusBar,
  closeHref = "/",
  maxWidthClassName = "max-w-5xl",
  className = "",
  bodyClassName = "",
}: WindowFrameProps) {
  const router = useRouter();
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);

  const handleClose = () => {
    if (closeHref) {
      router.push(closeHref);
    }
  };

  return (
    <section
      aria-label={title}
      className={`os-window flex w-full flex-col overflow-hidden rounded-[5px] md:min-h-0 ${maximized
          ? "max-w-none md:h-full md:flex-1"
          : `${maxWidthClassName} md:max-h-full`
        } ${className}`}
    >
      {/* Titlebar (always visible inside viewport bounds) */}
      <div className="os-titlebar flex h-9 shrink-0 items-center justify-between gap-2 px-2.5 select-none">
        <div className="flex min-w-0 items-center gap-2">
          {icon ? (
            <span className="flex h-4 w-4 shrink-0 items-center justify-center opacity-95">
              {icon}
            </span>
          ) : null}
          <span className="truncate text-[13px] font-bold tracking-[0.01em]">
            {title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setMinimized((prev) => !prev)}
            aria-label={minimized ? `Restore ${title}` : `Minimize ${title}`}
            title={minimized ? "Restore" : "Minimize"}
            className="hidden h-6 w-6 items-center justify-center rounded-[2px] border border-white/25 transition-colors sm:inline-flex"
            style={{ backgroundColor: "var(--titlebar-control-bg)" }}
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => {
              setMinimized(false);
              setMaximized((prev) => !prev);
            }}
            aria-label={
              maximized ? `Restore ${title} width` : `Expand ${title}`
            }
            title={maximized ? "Restore width" : "Expand"}
            className="hidden h-6 w-6 items-center justify-center rounded-[2px] border border-white/25 transition-colors sm:inline-flex"
            style={{ backgroundColor: "var(--titlebar-control-bg)" }}
          >
            {maximized ? (
              <Minimize2 className="h-3 w-3" strokeWidth={2.4} />
            ) : (
              <Square className="h-3 w-3" strokeWidth={2.4} />
            )}
          </button>
          <button
            type="button"
            onClick={handleClose}
            aria-label={`Close ${title}`}
            title={closeHref ? "Return to This PC" : "Desktop home"}
            className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-white/30 text-white transition-colors"
            style={{ backgroundColor: "var(--titlebar-close-bg)" }}
          >
            <X className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Optional toolbar */}
      {!minimized && toolbar ? (
        <div
          className="shrink-0 border-b px-3 py-2"
          style={{
            backgroundColor: "var(--surface-subtle)",
            borderColor: "var(--window-border-inner)",
          }}
        >
          {toolbar}
        </div>
      ) : null}

      {/* Independently scrollable window body on desktop */}
      {!minimized ? (
        <div
          className={`min-h-0 min-w-0 flex-1 md:overflow-y-auto ${bodyClassName}`}
        >
          {children}
        </div>
      ) : (
        <div
          className="flex items-center justify-between px-4 py-2 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          <span>
            Window minimized. Use restore in the titlebar to view contents.
          </span>
          <button
            type="button"
            onClick={() => setMinimized(false)}
            className="os-btn rounded-[2px] px-2.5 py-1 text-xs font-medium"
          >
            Restore
          </button>
        </div>
      )}

      {/* Optional status bar */}
      {!minimized && statusBar ? (
        <div
          className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t px-3 py-1.5 text-[11px]"
          style={{
            backgroundColor: "var(--status-bg)",
            borderColor: "var(--status-border)",
            color: "var(--text-muted)",
          }}
        >
          {statusBar}
        </div>
      ) : null}
    </section>
  );
}
