export const PATCH_MARKER: string;
export const SIMULATOR_PREREQUISITE_ORIGINAL: string;
export const SIMULATOR_ID_CHECK_ORIGINAL: string;
export const PROCESS_CHECK_ORIGINAL: string;
export const OPEN_SIMULATOR_ORIGINAL: string;
export const ACTIVATE_ORIGINAL: string;

export function isExpoCli54(version: string): boolean;
export function assertExpoCli54(version: string): void;
export function patchSimulatorAppPrerequisite(contents: string): string;
export function patchEnsureSimulatorAppRunning(contents: string): string;
export function patchAppleDeviceManager(contents: string): string;
export function resolveExpoCliRoot(projectRoot: string): string;
export function applyExpoCliDeviceHubPatch(projectRoot: string): {
  version: string;
  changed: string[];
  skipped: boolean;
};
