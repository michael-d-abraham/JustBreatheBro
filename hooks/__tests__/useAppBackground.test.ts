/// <reference path="./react-test-renderer.d.ts" />
import { act, createElement } from "react";
import TestRenderer from "react-test-renderer";
import { useAppBackground } from "@/hooks/useAppBackground";

const mockListeners = new Set<(state: string) => void>();
jest.mock("react-native", () => ({
  AppState: {
    addEventListener: (_event: string, listener: (state: string) => void) => {
      mockListeners.add(listener);
      return { remove: () => mockListeners.delete(listener) };
    },
  },
}));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function Harness({ onBackground }: { onBackground: () => void }) {
  useAppBackground(onBackground);
  return null;
}

const emit = (state: string) => mockListeners.forEach((listener) => listener(state));

describe("useAppBackground", () => {
  it("fires on background only, with the latest callback, and stops on unmount", () => {
    const first = jest.fn();
    const latest = jest.fn();
    let renderer!: ReturnType<typeof TestRenderer.create>;
    act(() => {
      renderer = TestRenderer.create(createElement(Harness, { onBackground: first }));
    });
    act(() => renderer.update(createElement(Harness, { onBackground: latest })));
    expect(mockListeners.size).toBe(1);

    emit("inactive"); // Control Center
    emit("active");
    expect(latest).not.toHaveBeenCalled();

    emit("inactive");
    emit("background");
    expect(latest).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();

    act(() => renderer.unmount());
    expect(mockListeners.size).toBe(0);
  });
});
