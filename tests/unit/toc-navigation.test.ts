import { describe, expect, it } from "vitest";
import { scrollTopToRevealItem } from "../../src/lib/utils/tocNavigation";

describe("TOC current-item reveal", () => {
  const viewport = { top: 100, bottom: 500 };

  it("does not move an item that is already fully visible", () => {
    expect(scrollTopToRevealItem(viewport, { top: 180, bottom: 210 }, 300)).toBeNull();
  });

  it("reveals an item above the viewport with an inset", () => {
    expect(scrollTopToRevealItem(viewport, { top: 80, bottom: 110 }, 300, 8)).toBe(272);
  });

  it("reveals an item below the viewport with an inset", () => {
    expect(scrollTopToRevealItem(viewport, { top: 490, bottom: 520 }, 300, 8)).toBe(328);
  });

  it("never produces a negative scroll position", () => {
    expect(scrollTopToRevealItem(viewport, { top: 0, bottom: 30 }, 20, 8)).toBe(0);
  });
});
