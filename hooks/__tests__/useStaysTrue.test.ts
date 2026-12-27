/// <reference path="./react-test-renderer.d.ts" />
import { act, createElement } from "react";
import TestRenderer from "react-test-renderer";
import { useStaysTrue } from "@/hooks/useStaysTrue";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe("useStaysTrue", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("turns on after an unbroken wait, resets on a break, and leaves no timer", () => {
    let result = false;
    function Harness({ value }: { value: boolean }) {
      result = useStaysTrue(value, 1000);
      return null;
    }
    const set = (value: boolean) =>
      act(() => renderer.update(createElement(Harness, { value })));
    const wait = (ms: number) => act(() => void jest.advanceTimersByTime(ms));

    let renderer!: ReturnType<typeof TestRenderer.create>;
    act(() => {
      renderer = TestRenderer.create(createElement(Harness, { value: true }));
    });
    wait(900);
    expect(result).toBe(false);
    set(false); // a break starts the wait again
    set(true);
    wait(900);
    expect(result).toBe(false);
    wait(100);
    expect(result).toBe(true);
    set(false);
    expect(result).toBe(false);
    set(true);
    expect(result).toBe(false);
    act(() => renderer.unmount());
    expect(jest.getTimerCount()).toBe(0);
  });
});
