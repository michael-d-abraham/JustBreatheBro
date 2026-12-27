import { phaseAnnouncement, sessionStatusLabel } from "@/lib/breathingPhaseLabel";

describe("breathing phase labels", () => {
  it("announces each phase, but not phases the technique skips", () => {
    expect(phaseAnnouncement("inhale", 4000)).toBe("Inhale");
    expect(phaseAnnouncement("hold1", 4000)).toBe("Hold");
    expect(phaseAnnouncement("hold2", 0)).toBeNull();
    expect(phaseAnnouncement("idle", 1000)).toBeNull();
  });

  it("describes the session, including when paused", () => {
    expect(sessionStatusLabel("exhale", false)).toBe("Exhale");
    expect(sessionStatusLabel("exhale", true)).toBe("Paused, exhale");
    expect(sessionStatusLabel("idle", false)).toBe("Breathing session");
  });
});
