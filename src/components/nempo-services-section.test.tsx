import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { NempoServicesSection } from "./nempo-services-section";

vi.mock("@tanstack/react-router", () => ({ Link: ({ to, children, ...props }: { to: string; children: React.ReactNode }) => <a href={to} {...props}>{children}</a> }));
vi.mock("@/components/deer-mascot", () => ({ DeerMascot: () => null }));

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals(); Reflect.deleteProperty(HTMLElement.prototype, "scrollTo"); });

it("starts at Link Bio and advances only after the packages are visible", () => {
  vi.useFakeTimers();
  const scrollTo = vi.fn();
  Object.defineProperty(HTMLElement.prototype, "scrollTo", { configurable: true, value: () => {} });
  vi.spyOn(HTMLElement.prototype, "scrollTo").mockImplementation(scrollTo);
  vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(1400);
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(460);
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(460);
  vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockImplementation(function (this: HTMLElement) {
    return this.dataset['offer'] === 'menu-digital' ? 476 : this.dataset['offer'] === 'menu-pdf' ? 952 : 0;
  });
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  let onVisibility: IntersectionObserverCallback | undefined;
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) { onVisibility = callback; }
    observe() {} disconnect() {}
  });
  render(<NempoServicesSection />);
  expect(scrollTo).toHaveBeenCalledWith({ left: 0, behavior: "instant" });
  scrollTo.mockClear();
  act(() => { vi.advanceTimersByTime(11000); });
  expect(scrollTo).not.toHaveBeenCalled();
  act(() => { onVisibility?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver); });
  act(() => { vi.advanceTimersByTime(5000); });
  expect(scrollTo).toHaveBeenCalledWith({ left: 476, behavior: "smooth" });
  scrollTo.mockClear();
  act(() => { onVisibility?.([{ isIntersecting: false } as IntersectionObserverEntry], {} as IntersectionObserver); });
  act(() => { vi.advanceTimersByTime(10000); });
  expect(scrollTo).not.toHaveBeenCalled();
});