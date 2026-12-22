#!/usr/bin/env node
/**
 * Apply the Expo 54 Device Hub CLI patch after npm install.
 * Safe to run more than once. Skips with a warning when @expo/cli is not 54.x.
 * Fails if CLI 54.x is present and the expected source is missing.
 */
const { applyExpoCliDeviceHubPatch } = require("../lib/patchExpoCliDeviceHub");

const projectRoot = process.cwd();
const result = applyExpoCliDeviceHubPatch(projectRoot);

if (result.skipped) {
  console.warn(
    `Skipping Expo CLI Device Hub patch: found @expo/cli ${result.version ?? "unknown"}, which is not 54.x. This patch only applies to Expo SDK 54 CLI sources.`,
  );
  process.exit(0);
}

if (result.changed.length === 0) {
  console.log(`Expo CLI ${result.version} Device Hub patch already applied.`);
} else {
  console.log(
    `Patched Expo CLI ${result.version} for Device Hub (${result.changed.length} file${result.changed.length === 1 ? "" : "s"}).`,
  );
}
