#!/usr/bin/env node
/**
 * Apply the Expo 54 Device Hub CLI patch after npm install.
 * Safe to run more than once. Fails if @expo/cli is not the expected 54.x source.
 */
const { applyExpoCliDeviceHubPatch } = require("../lib/patchExpoCliDeviceHub");

const projectRoot = process.cwd();
const result = applyExpoCliDeviceHubPatch(projectRoot);

if (result.changed.length === 0) {
  console.log(`Expo CLI ${result.version} Device Hub patch already applied.`);
} else {
  console.log(
    `Patched Expo CLI ${result.version} for Device Hub (${result.changed.length} file${result.changed.length === 1 ? "" : "s"}).`,
  );
}
