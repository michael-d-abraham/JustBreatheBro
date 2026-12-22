const fs = require("fs");
const path = require("path");

const PATCH_MARKER = "justbreathebro-devicehub-patch";
const EXPECTED_CLI_MAJOR = "54";

const SIMULATOR_PREREQUISITE_ORIGINAL = `async function getSimulatorAppIdAsync() {
    try {
        return (await (0, _osascript().execAsync)('id of app "Simulator"')).trim();
    } catch  {
    // This error may occur in CI where the users intends to install just the simulators but no Xcode.
    }
    return null;
}`;

const SIMULATOR_PREREQUISITE_PATCHED = `async function getSimulatorAppIdAsync() {
    // ${PATCH_MARKER}: Xcode 27 replaced Simulator.app with DeviceHub.app.
    const knownIds = [
        'com.apple.iphonesimulator',
        'com.apple.CoreSimulator.SimulatorTrampoline',
        'com.apple.dt.Devices'
    ];
    for (const appName of [
        'Simulator',
        'DeviceHub',
        'Device Hub'
    ]){
        try {
            const result = (await (0, _osascript().execAsync)('id of app "' + appName + '"')).trim();
            if (knownIds.includes(result)) {
                return result;
            }
        } catch  {
        // Keep looking: Simulator may be missing, or Launch Services may resolve the name to Xcode.
        }
    }
    return null;
}`;

const SIMULATOR_ID_CHECK_ORIGINAL =
  "if (result !== 'com.apple.iphonesimulator' && result !== 'com.apple.CoreSimulator.SimulatorTrampoline') {";

const SIMULATOR_ID_CHECK_PATCHED =
  "if (result !== 'com.apple.iphonesimulator' && result !== 'com.apple.CoreSimulator.SimulatorTrampoline' && result !== 'com.apple.dt.Devices') {";

const PROCESS_CHECK_ORIGINAL =
  `'tell app "System Events" to count processes whose name is "Simulator"'`;

const PROCESS_CHECK_PATCHED =
  `'tell app "System Events" to count processes whose name is "Simulator" or name is "DeviceHub" or name is "Devices"'`;

const OPEN_SIMULATOR_ORIGINAL = `async function openSimulatorAppAsync(device) {
    const args = [
        '-a',
        'Simulator'
    ];
    if (device.udid) {
        // This has no effect if the app is already running.
        args.push('--args', '-CurrentDeviceUDID', device.udid);
    }
    await (0, _spawnasync().default)('open', args);
}`;

const OPEN_SIMULATOR_PATCHED = `async function openSimulatorAppAsync(device) {
    // ${PATCH_MARKER}: keep Simulator.app when it exists; otherwise open Device Hub.
    try {
        const args = [
            '-a',
            'Simulator'
        ];
        if (device.udid) {
            // This has no effect if the app is already running.
            args.push('--args', '-CurrentDeviceUDID', device.udid);
        }
        await (0, _spawnasync().default)('open', args);
    } catch  {
        const deviceHubArgs = device.udid ? [
            'devices://device/open?id=' + device.udid
        ] : [
            '-a',
            'DeviceHub'
        ];
        await (0, _spawnasync().default)('open', deviceHubArgs);
    }
}`;

const ACTIVATE_ORIGINAL = `await _osascript().execAsync(\`tell application "Simulator" to activate\`);`;

const ACTIVATE_PATCHED = `try {
            await _osascript().execAsync(\`tell application "Simulator" to activate\`);
        } catch  {
            // ${PATCH_MARKER}
            await _osascript().execAsync(\`tell application "DeviceHub" to activate\`);
        }`;

function replaceOnce(contents, original, patched, label) {
  if (contents.includes(patched)) {
    return contents;
  }
  if (!contents.includes(original)) {
    throw new Error(
      `Cannot patch Expo CLI for Device Hub: expected ${label} was not found. The installed @expo/cli is not the Expo 54 source this patch supports.`,
    );
  }
  return contents.replace(original, patched);
}

function isExpoCli54(version) {
  return typeof version === "string" && version.startsWith(`${EXPECTED_CLI_MAJOR}.`);
}

function assertExpoCli54(version) {
  if (!isExpoCli54(version)) {
    throw new Error(
      `Cannot patch Expo CLI for Device Hub: expected @expo/cli 54.x, found ${version ?? "unknown"}.`,
    );
  }
}

function patchSimulatorAppPrerequisite(contents) {
  let next = contents;
  if (!next.includes(PATCH_MARKER) || !next.includes("com.apple.dt.Devices")) {
    next = replaceOnce(
      next,
      SIMULATOR_PREREQUISITE_ORIGINAL,
      SIMULATOR_PREREQUISITE_PATCHED,
      "SimulatorAppPrerequisite getSimulatorAppIdAsync",
    );
  }
  next = replaceOnce(
    next,
    SIMULATOR_ID_CHECK_ORIGINAL,
    SIMULATOR_ID_CHECK_PATCHED,
    "SimulatorAppPrerequisite bundle id check",
  );
  return next;
}

function patchEnsureSimulatorAppRunning(contents) {
  let next = replaceOnce(
    contents,
    PROCESS_CHECK_ORIGINAL,
    PROCESS_CHECK_PATCHED,
    "ensureSimulatorAppRunning process check",
  );
  next = replaceOnce(
    next,
    OPEN_SIMULATOR_ORIGINAL,
    OPEN_SIMULATOR_PATCHED,
    "ensureSimulatorAppRunning openSimulatorAppAsync",
  );
  return next;
}

function patchAppleDeviceManager(contents) {
  return replaceOnce(
    contents,
    ACTIVATE_ORIGINAL,
    ACTIVATE_PATCHED,
    "AppleDeviceManager Simulator activate",
  );
}

function resolveExpoCliRoot(projectRoot) {
  const candidates = [
    path.join(projectRoot, "node_modules", "expo", "node_modules", "@expo", "cli"),
    path.join(projectRoot, "node_modules", "@expo", "cli"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(path.join(candidate, "package.json"))) {
      return candidate;
    }
  }
  throw new Error(
    "Cannot patch Expo CLI for Device Hub: @expo/cli was not found under node_modules/expo or node_modules/@expo.",
  );
}

function patchFile(filePath, patcher) {
  const original = fs.readFileSync(filePath, "utf8");
  const patched = patcher(original);
  if (patched !== original) {
    fs.writeFileSync(filePath, patched);
    return true;
  }
  return false;
}

function applyExpoCliDeviceHubPatch(projectRoot) {
  const cliRoot = resolveExpoCliRoot(projectRoot);
  const version = JSON.parse(fs.readFileSync(path.join(cliRoot, "package.json"), "utf8")).version;
  if (!isExpoCli54(version)) {
    return { version, changed: [], skipped: true };
  }
  assertExpoCli54(version);

  const files = [
    [
      path.join(cliRoot, "build", "src", "start", "doctor", "apple", "SimulatorAppPrerequisite.js"),
      patchSimulatorAppPrerequisite,
    ],
    [
      path.join(cliRoot, "build", "src", "start", "platforms", "ios", "ensureSimulatorAppRunning.js"),
      patchEnsureSimulatorAppRunning,
    ],
    [
      path.join(cliRoot, "build", "src", "start", "platforms", "ios", "AppleDeviceManager.js"),
      patchAppleDeviceManager,
    ],
  ];

  const changed = [];
  for (const [filePath, patcher] of files) {
    if (!fs.existsSync(filePath)) {
      throw new Error(`Cannot patch Expo CLI for Device Hub: missing ${filePath}`);
    }
    if (patchFile(filePath, patcher)) {
      changed.push(filePath);
    }
  }
  return { version, changed, skipped: false };
}

module.exports = {
  PATCH_MARKER,
  isExpoCli54,
  assertExpoCli54,
  patchSimulatorAppPrerequisite,
  patchEnsureSimulatorAppRunning,
  patchAppleDeviceManager,
  applyExpoCliDeviceHubPatch,
  resolveExpoCliRoot,
  SIMULATOR_PREREQUISITE_ORIGINAL,
  SIMULATOR_ID_CHECK_ORIGINAL,
  PROCESS_CHECK_ORIGINAL,
  OPEN_SIMULATOR_ORIGINAL,
  ACTIVATE_ORIGINAL,
};
