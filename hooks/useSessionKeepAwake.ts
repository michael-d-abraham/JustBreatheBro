import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import { useEffect } from "react";

const KEEP_AWAKE_TAG = "breathing-session";

/** Keeps the screen on while `active`. Paused or finished sessions let it sleep as usual. */
export function useSessionKeepAwake(active: boolean) {
  useEffect(() => {
    if (!active) return;
    // Staying awake is a nicety: a failure must never interrupt the session.
    activateKeepAwakeAsync(KEEP_AWAKE_TAG).catch(() => {});
    return () => {
      deactivateKeepAwake(KEEP_AWAKE_TAG).catch(() => {});
    };
  }, [active]);
}
