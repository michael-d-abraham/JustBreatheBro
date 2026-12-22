import fs from "fs";
import os from "os";
import path from "path";

import {
  ACTIVATE_ORIGINAL,
  OPEN_SIMULATOR_ORIGINAL,
  PROCESS_CHECK_ORIGINAL,
  SIMULATOR_ID_CHECK_ORIGINAL,
  SIMULATOR_PREREQUISITE_ORIGINAL,
  applyExpoCliDeviceHubPatch,
  assertExpoCli54,
  patchAppleDeviceManager,
  patchEnsureSimulatorAppRunning,
  patchSimulatorAppPrerequisite,
} from "@/lib/patchExpoCliDeviceHub";

function writeFakeExpoCli(projectRoot: string, version: string) {
  const cliRoot = path.join(
    projectRoot,
    "node_modules",
    "expo",
    "node_modules",
    "@expo",
    "cli",
  );
  fs.mkdirSync(cliRoot, { recursive: true });
  fs.writeFileSync(
    path.join(cliRoot, "package.json"),
    JSON.stringify({ name: "@expo/cli", version }),
  );
  return cliRoot;
}

describe("assertExpoCli54", () => {
  it("accepts Expo CLI 54.x", () => {
    expect(() => assertExpoCli54("54.0.19")).not.toThrow();
  });

  it("fails loudly for any other major version", () => {
    expect(() => assertExpoCli54("56.1.25")).toThrow(/expected @expo\/cli 54\.x/);
    expect(() => assertExpoCli54("")).toThrow(/expected @expo\/cli 54\.x/);
  });
});

describe("patchSimulatorAppPrerequisite", () => {
  const original = `${SIMULATOR_PREREQUISITE_ORIGINAL}
        if (!result) {
            throw new Error('missing');
        }
        ${SIMULATOR_ID_CHECK_ORIGINAL}
            throw new Error('unknown');
        }
`;

  it("falls back to Device Hub and accepts com.apple.dt.Devices", () => {
    const patched = patchSimulatorAppPrerequisite(original);
    expect(patched).toContain('id of app "');
    expect(patched).toContain("'DeviceHub'");
    expect(patched).toContain("com.apple.dt.Devices");
    expect(patched).not.toContain(SIMULATOR_ID_CHECK_ORIGINAL);
  });

  it("is idempotent", () => {
    const once = patchSimulatorAppPrerequisite(original);
    expect(patchSimulatorAppPrerequisite(once)).toBe(once);
  });

  it("fails loudly when the Expo 54 lookup strings are missing", () => {
    expect(() => patchSimulatorAppPrerequisite("async function other() {}")).toThrow(
      /not the Expo 54 source/,
    );
  });
});

describe("patchEnsureSimulatorAppRunning", () => {
  const original = `        const zeroMeansNo = (await _osascript().execAsync(${PROCESS_CHECK_ORIGINAL})).trim();
${OPEN_SIMULATOR_ORIGINAL}
`;

  it("detects Device Hub and opens it when Simulator.app is missing", () => {
    const patched = patchEnsureSimulatorAppRunning(original);
    expect(patched).toContain('name is "DeviceHub"');
    expect(patched).toContain("devices://device/open?id=");
    expect(patched).toContain("'-a',\n            'Simulator'");
  });

  it("is idempotent", () => {
    const once = patchEnsureSimulatorAppRunning(original);
    expect(patchEnsureSimulatorAppRunning(once)).toBe(once);
  });
});

describe("patchAppleDeviceManager", () => {
  it("activates Device Hub when Simulator cannot be activated", () => {
    const patched = patchAppleDeviceManager(ACTIVATE_ORIGINAL);
    expect(patched).toContain('tell application "DeviceHub" to activate');
  });

  it("is idempotent", () => {
    const once = patchAppleDeviceManager(ACTIVATE_ORIGINAL);
    expect(patchAppleDeviceManager(once)).toBe(once);
  });

  it("fails loudly when the Simulator activate call is missing", () => {
    expect(() => patchAppleDeviceManager("await activateSomethingElse();")).toThrow(
      /not the Expo 54 source/,
    );
  });
});

describe("applyExpoCliDeviceHubPatch skip", () => {
  let projectRoot: string;

  beforeEach(() => {
    projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), "devicehub-patch-"));
  });

  afterEach(() => {
    fs.rmSync(projectRoot, { recursive: true, force: true });
  });

  it("skips without throwing when @expo/cli is not 54.x", () => {
    writeFakeExpoCli(projectRoot, "55.0.37");
    expect(applyExpoCliDeviceHubPatch(projectRoot)).toEqual({
      version: "55.0.37",
      changed: [],
      skipped: true,
    });
  });

  it("fails loudly when CLI 54.x is present and the expected source is missing", () => {
    writeFakeExpoCli(projectRoot, "54.0.19");
    expect(() => applyExpoCliDeviceHubPatch(projectRoot)).toThrow(
      /Cannot patch Expo CLI for Device Hub: missing/,
    );
  });
});
