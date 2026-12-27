import { globalRoomStatusText } from "@/lib/globalRoomStatus";

describe("globalRoomStatusText", () => {
  it("explains a slow start instead of looking stuck", () => {
    expect(globalRoomStatusText("connecting", 0, false)).toBe("Connecting…");
    expect(globalRoomStatusText("connecting", 0, true)).toBe("Waking the room up…");
  });

  it("describes every other state the same, slow or not", () => {
    for (const slow of [false, true]) {
      expect(globalRoomStatusText("connected", 1, slow)).toBe("Just you here for now");
      expect(globalRoomStatusText("connected", 3, slow)).toBe("3 people here");
      expect(globalRoomStatusText("reconnecting", 0, slow)).toBe("Reconnecting…");
      expect(globalRoomStatusText("disconnected", 0, slow)).toBe("Offline");
    }
  });
});
