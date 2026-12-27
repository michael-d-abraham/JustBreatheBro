/// <reference path="./react-test-renderer.d.ts" />
import { act, createElement } from "react";
import TestRenderer from "react-test-renderer";
import { useSessionKeepAwake } from "@/hooks/useSessionKeepAwake";

const mockActivate = jest.fn((_tag: string) => Promise.resolve());
const mockDeactivate = jest.fn((_tag: string) => Promise.resolve());
jest.mock("expo-keep-awake", () => ({
  activateKeepAwakeAsync: (tag: string) => mockActivate(tag),
  deactivateKeepAwake: (tag: string) => mockDeactivate(tag),
}));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function Harness({ active }: { active: boolean }) {
  useSessionKeepAwake(active);
  return null;
}

function render(active: boolean) {
  let renderer!: ReturnType<typeof TestRenderer.create>;
  act(() => {
    renderer = TestRenderer.create(createElement(Harness, { active }));
  });
  return {
    set: (next: boolean) => act(() => renderer.update(createElement(Harness, { active: next }))),
    unmount: () => act(() => renderer.unmount()),
  };
}

describe("useSessionKeepAwake", () => {
  beforeEach(() => jest.clearAllMocks());

  it("holds the screen on only while active, once per change", () => {
    const view = render(false);
    expect(mockActivate).not.toHaveBeenCalled();
    view.set(true);
    view.set(true);
    expect(mockActivate).toHaveBeenCalledTimes(1);
    view.set(false); // paused
    expect(mockDeactivate).toHaveBeenCalledTimes(1);
    view.unmount();
    expect(mockDeactivate).toHaveBeenCalledTimes(1);
  });

  it("releases on unmount mid-session and survives a native failure", async () => {
    mockActivate.mockRejectedValueOnce(new Error("unavailable"));
    const view = render(true);
    await act(async () => {});
    view.unmount();
    expect(mockDeactivate).toHaveBeenCalledTimes(1);
  });
});
