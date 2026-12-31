"use client";

/**
 * Dual-layer real WebP wallpaper crossfade for Daylight Blue and Midnight Slate,
 * topped with a GPU-composited atmospheric dusk/dawn wash layer.
 *
 * Pixel analysis of the two 2000x1125 assets shows the green hill ridge sits
 * ~44.5px (3.96% of image height) higher in `windows-dark-mode.webp` than in
 * `windows-light-mode.webp`. Applying matching `scale(1.10)` to both layers and
 * translating the dark layer down by `3.96%` aligns the horizon pixel-for-pixel
 * across themes with zero blank edges at top or bottom.
 */
export function Wallpaper() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-screen overflow-hidden select-none"
        style={{ backgroundColor: "var(--wallpaper-fallback)" }}
      >
        {/* Daylight Blue WebP Wallpaper */}
        <div
          className="wallpaper-layer absolute inset-0 h-full w-full"
          style={{
            opacity: "var(--wallpaper-day-opacity)",
            backgroundColor: "#245EDB",
            backgroundImage: 'url("/images/windows-light-mode.webp")',
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
            transform: "scale(1.10)",
            transformOrigin: "center center",
          }}
        />

        {/* Midnight Slate WebP Wallpaper (horizon-matched to Daylight Blue) */}
        <div
          className="wallpaper-layer absolute inset-0 h-full w-full"
          style={{
            opacity: "var(--wallpaper-night-opacity)",
            backgroundColor: "#0F1522",
            backgroundImage: 'url("/images/windows-dark-mode.webp")',
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
            transform: "scale(1.10) translateY(3.96%)",
            transformOrigin: "center center",
          }}
        />
      </div>

      {/* Dusk / Golden-Hour / Dawn atmospheric transition wash */}
      <div
        aria-hidden="true"
        className="atmosphere-wash pointer-events-none fixed inset-0 z-[1] select-none"
      />
    </>
  );
}
