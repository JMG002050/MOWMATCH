import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

if (!globalThis.crypto) {
  globalThis.crypto = {};
}

if (!globalThis.crypto.randomUUID) {
  globalThis.crypto.randomUUID = () => "test-booking-id";
}

window.scrollTo = vi.fn();
