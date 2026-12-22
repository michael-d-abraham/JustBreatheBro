import {
  ACTIVATE_ORIGINAL,
  OPEN_SIMULATOR_ORIGINAL,
  PROCESS_CHECK_ORIGINAL,
  SIMULATOR_ID_CHECK_ORIGINAL,
  SIMULATOR_PREREQUISITE_ORIGINAL,
  assertExpoCli54,
  patchAppleDeviceManager,
  patchEnsureSimulatorAppRunning,
  patchSimulatorAppPrerequisite,
} from "@/lib/patchExpoCliDeviceHub";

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
