"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SQL_SNIPPETS } from "@/data/sqlSnippets";
import { playUiClick } from "@/utils/soundEngine";

type CyclePhase = "typing" | "running" | "result" | "clearing";

const TYPE_CHAR_MS = 60;
const RUN_DELAY_MS = 500;
const HOLD_RESULT_MS = 6800;
const CLEAR_GAP_MS = 600;

export function MiniSqlIdeStrip() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<CyclePhase>("result");
  const [typedLength, setTypedLength] = useState(SQL_SNIPPETS[0].query.length);
  const [reducedMotion, setReducedMotion] = useState(false);

  const timerRef = useRef<number | null>(null);
  const snippet = SQL_SNIPPETS[index];

  const clearScheduled = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Detect prefers-reduced-motion cleanly
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = (matches: boolean) => {
      setReducedMotion(matches);
      if (matches) {
        clearScheduled();
        setIndex(0);
        setTypedLength(SQL_SNIPPETS[0].query.length);
        setPhase("result");
      }
    };

    syncPreference(mq.matches);
    const handler = (event: MediaQueryListEvent) => syncPreference(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [clearScheduled]);

  // Kick off typing animation on mount when motion is allowed
  useEffect(() => {
    if (reducedMotion) return;
    const startTimer = window.setTimeout(() => {
      setTypedLength(0);
      setPhase("typing");
    }, 1200);
    return () => window.clearTimeout(startTimer);
  }, [reducedMotion]);

  // Drive the calm 5-phase query cycle
  useEffect(() => {
    if (reducedMotion) return;
    clearScheduled();

    if (phase === "typing") {
      if (typedLength < snippet.query.length) {
        timerRef.current = window.setTimeout(() => {
          setTypedLength((prev) => prev + 1);
        }, TYPE_CHAR_MS);
      } else {
        timerRef.current = window.setTimeout(() => {
          setPhase("running");
        }, 120);
      }
    } else if (phase === "running") {
      timerRef.current = window.setTimeout(() => {
        setPhase("result");
      }, RUN_DELAY_MS);
    } else if (phase === "result") {
      timerRef.current = window.setTimeout(() => {
        setPhase("clearing");
      }, HOLD_RESULT_MS);
    } else if (phase === "clearing") {
      timerRef.current = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % SQL_SNIPPETS.length);
        setTypedLength(0);
        setPhase("typing");
      }, CLEAR_GAP_MS);
    }

    return clearScheduled;
  }, [phase, typedLength, snippet.query.length, reducedMotion, clearScheduled]);

  const handleRunNext = () => {
    playUiClick();
    clearScheduled();
    const nextIdx = (index + 1) % SQL_SNIPPETS.length;
    setIndex(nextIdx);
    setTypedLength(SQL_SNIPPETS[nextIdx].query.length);
    setPhase(reducedMotion ? "result" : "running");
  };

  const displayedQuery =
    reducedMotion || phase === "running" || phase === "result"
      ? snippet.query
      : snippet.query.slice(0, typedLength);

  const showResult = reducedMotion || phase === "result";
  const showCaret = !reducedMotion && (phase === "typing" || phase === "clearing");

  return (
    <section
      aria-label="Interactive SQL and DAX query strip"
      onClick={handleRunNext}
      className="sql-ide-strip cursor-pointer overflow-hidden rounded-[2px] border"
      style={{
        borderColor: "var(--window-border-inner)",
        backgroundColor: "var(--sql-row-bg)",
      }}
    >
      {/* Top query prompt bar */}
      <div
        className="flex min-h-[34px] items-center justify-between gap-3 border-b px-3 py-1.5"
        style={{
          backgroundColor: "var(--sql-header-bg)",
          borderColor: "var(--sql-border)",
        }}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
          <span
            aria-hidden="true"
            className="shrink-0 font-mono text-[10.5px] font-bold select-none"
            style={{ color: "var(--sql-accent)" }}
          >
            SQL&gt;
          </span>
          <code
            className="min-w-0 flex-1 truncate font-mono text-[11px] sm:text-[11.5px]"
            style={{ color: "var(--text-main)" }}
          >
            {displayedQuery}
            {showCaret ? (
              <span
                aria-hidden="true"
                className="sql-caret ml-0.5 inline-block h-[13px] w-[6px] align-[-2px]"
                style={{ backgroundColor: "var(--sql-accent)" }}
              />
            ) : null}
          </code>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {phase === "running" && !reducedMotion ? (
            <span
              className="font-mono text-[10.5px]"
              style={{ color: "var(--sql-running)" }}
            >
              Running...
            </span>
          ) : null}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              handleRunNext();
            }}
            aria-label="Run next SQL query snippet"
            className="os-btn-retro rounded-[2px] px-2 py-0.5 font-mono text-[10.5px] font-semibold"
          >
            Run Next ▸
          </button>
        </div>
      </div>

      {/* Stable-height result table area (prevents layout shift during cycles) */}
      <div className="min-h-[70px]">
        <div
          className={`transition-opacity duration-200 ${
            showResult
              ? "opacity-100"
              : phase === "running"
                ? "opacity-55"
                : "opacity-35"
          }`}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left font-mono text-[11px]">
              <thead>
                <tr
                  className="border-b"
                  style={{
                    backgroundColor: "var(--sql-header-bg)",
                    borderColor: "var(--sql-border)",
                    color: "var(--text-muted)",
                  }}
                >
                  {snippet.columns.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="border-r px-3 py-1 font-semibold last:border-r-0"
                      style={{ borderColor: "var(--sql-border)" }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ backgroundColor: "var(--sql-row-bg)" }}>
                  {snippet.row.map((cell, cellIdx) => (
                    <td
                      key={`${snippet.id}-${cellIdx}`}
                      className="border-r px-3 py-1.5 whitespace-nowrap last:border-r-0"
                      style={{
                        borderColor: "var(--sql-border)",
                        color: cell.includes("✓")
                          ? "var(--sql-ok)"
                          : "var(--text-main)",
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div
            className="flex items-center justify-between border-t px-3 py-1 font-mono text-[10px]"
            style={{
              backgroundColor: "var(--sql-header-bg)",
              borderColor: "var(--sql-border)",
              color: "var(--text-muted)",
            }}
          >
            <span>
              <span style={{ color: "var(--sql-ok)" }}>✓</span> 1 row returned ·{" "}
              {snippet.execTime}
            </span>
            <span className="opacity-80">
              Query {index + 1} / {SQL_SNIPPETS.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
