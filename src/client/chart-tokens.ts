/**
 * Semantic chart tokens shared by every Recharts view.
 *
 * The CSS custom properties are declared on `.react-island` in `ui.css`, so
 * charts follow the active theme and keep these contrast targets on the
 * lemonade surface: series >= 3:1, axis / label text >= 4.5:1.
 * Series are never distinguished by color alone: line charts add point
 * markers and a legend, bar charts add value labels.
 */
export const chartTickStyle = {
  fill: "var(--chart-axis)",
  fontSize: 12,
} as const;

export const chartLabelStyle = {
  fill: "var(--chart-label)",
  fontSize: 12,
} as const;

export const chartTooltipStyle = {
  background: "var(--popover)",
  color: "var(--popover-foreground)",
  border: "1px solid var(--input)",
  borderRadius: "var(--radius-s, 0.5rem)",
  fontSize: 12,
} as const;

/** Skip chart entrance animation for users who ask for reduced motion. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false)
  );
}
