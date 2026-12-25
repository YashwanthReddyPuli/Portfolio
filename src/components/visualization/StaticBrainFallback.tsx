/**
 * Lightweight static fallback rendered only when WebGL is unavailable or fails.
 * Displays the YR. typographic brand mark without boxes or borders.
 */
export function StaticBrainFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      role="img"
      aria-label="YR monogram"
    >
      <span className="font-[var(--font-display)] text-[clamp(6rem,18vw,13rem)] font-semibold tracking-[-0.05em] text-[var(--color-text)] opacity-90">
        YR
        <span className="text-[var(--color-accent)]">.</span>
      </span>
    </div>
  );
}
