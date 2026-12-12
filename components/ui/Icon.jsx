/**
 * Reusable stroke-icon wrapper used by the rail, topbar and overlays.
 * `children` is one or more <path>/<circle> elements in a 24x24 viewBox.
 */
export default function Icon({ children, strokeWidth = 1.6, viewBox = "0 0 24 24" }) {
  return (
    <svg viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
      {children}
    </svg>
  );
}
