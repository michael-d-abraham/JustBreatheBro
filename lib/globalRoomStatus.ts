import type { SocketConnectionState } from "@/lib/reconnectingSocket";

/** A warm server answers in well under a second, so a wait this long means it is starting up. */
export const SLOW_CONNECT_MS = 4000;

export function globalRoomStatusText(
  state: SocketConnectionState,
  participantCount: number,
  isSlow: boolean,
): string {
  switch (state) {
    case "connected":
      return participantCount <= 1
        ? "Just you here for now"
        : `${participantCount} people here`;
    case "reconnecting":
      return "Reconnecting…";
    case "disconnected":
      return "Offline";
    default:
      return isSlow ? "Waking the room up…" : "Connecting…";
  }
}
