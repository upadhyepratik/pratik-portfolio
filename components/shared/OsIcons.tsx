import type { SVGProps } from "react";

/**
 * Original geometric emblem for Pratik OS (no third-party OS logos).
 */
export function PratikOsMark({ className = "h-4 w-4", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2.5" y="2.5" width="8.5" height="8.5" rx="1.5" fill="currentColor" />
      <rect x="13" y="2.5" width="8.5" height="8.5" rx="1.5" fill="#7DD3FC" />
      <rect x="2.5" y="13" width="8.5" height="8.5" rx="1.5" fill="#5EEAD4" />
      <rect
        x="13"
        y="13"
        width="8.5"
        height="8.5"
        rx="1.5"
        fill="currentColor"
        fillOpacity="0.82"
      />
    </svg>
  );
}
