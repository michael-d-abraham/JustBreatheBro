import type { BreathingPhase } from "@/hooks/useBreathingCycle";

const PHASE_LABELS: Record<BreathingPhase, string> = {
  idle: "",
  inhale: "Inhale",
  hold1: "Hold",
  exhale: "Exhale",
  hold2: "Hold",
};

/** The word shown in the ring. Empty before the session starts. */
export const breathingPhaseLabel = (phase: BreathingPhase) => PHASE_LABELS[phase];

/** What VoiceOver speaks when a phase begins. Null for phases this technique skips (0 seconds). */
export function phaseAnnouncement(phase: BreathingPhase, durationMs: number): string | null {
  return durationMs > 0 ? breathingPhaseLabel(phase) || null : null;
}

/** What VoiceOver reads for the session area as a whole. */
export function sessionStatusLabel(phase: BreathingPhase, isPaused: boolean): string {
  const label = breathingPhaseLabel(phase);
  if (!label) return "Breathing session";
  return isPaused ? `Paused, ${label.toLowerCase()}` : label;
}
