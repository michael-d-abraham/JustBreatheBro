import { useEffect, useLayoutEffect, useRef } from "react";
import { AppState } from "react-native";

/**
 * Calls the latest `onBackground` once each time the app goes to the background.
 * iOS `inactive` (Control Center, a notification) is not leaving the app, so it is ignored.
 */
export function useAppBackground(onBackground: () => void) {
  const onBackgroundRef = useRef(onBackground);
  useLayoutEffect(() => {
    onBackgroundRef.current = onBackground;
  }, [onBackground]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (next) => {
      if (next === "background") onBackgroundRef.current();
    });
    return () => subscription.remove();
  }, []);
}
