import "@testing-library/jest-dom/vitest";

// Node 25+/26 exposes an experimental global localStorage getter that evaluates
// to undefined without --localstorage-file; ensure a compliant Storage object
// is available on both globalThis and window in jsdom tests (no-op on Node 20/22).
if (typeof globalThis.localStorage?.clear !== "function") {
  const store = new Map<string, string>();
  const memoryStorage: Storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(String(key), String(value));
    },
  };
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    writable: true,
    value: memoryStorage,
  });
  if (typeof window !== "undefined") {
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      writable: true,
      value: memoryStorage,
    });
  }
}

// Mock next/font/local — not available outside Next.js build
vi.mock("next/font/local", () => ({
  default: () => ({ className: "mock-font", variable: "--mock-font" }),
}));

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: vi.fn(() => ({ push: vi.fn(), replace: vi.fn() })),
}));

import React from "react";

// Mock next/image
vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const imgProps = { ...props };
    delete imgProps.fill;
    delete imgProps.priority;
    return React.createElement("img", imgProps);
  },
}));
