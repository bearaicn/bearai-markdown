export interface VerticalBounds {
  top: number;
  bottom: number;
}

/** Returns the smallest scroll position that fully reveals an item, or null
 * when it is already visible. Coordinates are viewport-relative. */
export function scrollTopToRevealItem(
  viewport: VerticalBounds,
  item: VerticalBounds,
  currentScrollTop: number,
  inset = 8,
): number | null {
  const visibleTop = viewport.top + inset;
  const visibleBottom = viewport.bottom - inset;

  if (item.top < visibleTop) {
    return Math.max(0, currentScrollTop + item.top - visibleTop);
  }
  if (item.bottom > visibleBottom) {
    return Math.max(0, currentScrollTop + item.bottom - visibleBottom);
  }
  return null;
}
