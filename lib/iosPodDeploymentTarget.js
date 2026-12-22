/** Minimum iOS version Xcode 27 accepts for simulator deployment targets. */
const IOS_POD_DEPLOYMENT_TARGET = "15.1";

const PODFILE_DEPLOYMENT_TARGET_TAG = "justbreathebro-pod-deployment-target";

const POST_INSTALL_SNIPPET = `    # @generated begin ${PODFILE_DEPLOYMENT_TARGET_TAG}
    # Xcode 27 rejects simulator deployment targets below 15.0, including resource bundles.
    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |build_config|
        build_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '${IOS_POD_DEPLOYMENT_TARGET}'
      end
    end
    # @generated end ${PODFILE_DEPLOYMENT_TARGET_TAG}`;

/**
 * Insert a post_install hook that raises every Pods target, including resource
 * bundles, to IOS_POD_DEPLOYMENT_TARGET. Safe to run more than once.
 *
 * @param {string} contents
 * @returns {string}
 */
function applyPodDeploymentTargetToPodfile(contents) {
  if (contents.includes(`@generated begin ${PODFILE_DEPLOYMENT_TARGET_TAG}`)) {
    return contents;
  }

  const anchor = "react_native_post_install(";
  const anchorIndex = contents.indexOf(anchor);
  if (anchorIndex === -1) {
    throw new Error(
      "Cannot raise iOS pod deployment targets: ios/Podfile has no react_native_post_install call.",
    );
  }

  const closeMatch = contents.slice(anchorIndex).match(/\n(\s*)\)\n/);
  if (!closeMatch || closeMatch.index === undefined) {
    throw new Error(
      "Cannot raise iOS pod deployment targets: ios/Podfile react_native_post_install call is malformed.",
    );
  }

  const insertAt = anchorIndex + closeMatch.index + closeMatch[0].length;
  return `${contents.slice(0, insertAt)}${POST_INSTALL_SNIPPET}\n${contents.slice(insertAt)}`;
}

/**
 * Read IPHONEOS_DEPLOYMENT_TARGET values from a Pods pbxproj, using the nearest
 * PRODUCT_NAME when Xcode records one on that build configuration.
 *
 * @param {string} pbxproj
 * @returns {{ name: string, version: string }[]}
 */
function readPodDeploymentTargets(pbxproj) {
  const lines = pbxproj.split("\n");
  const results = [];

  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/IPHONEOS_DEPLOYMENT_TARGET = ([0-9.]+);/);
    if (!match) {
      continue;
    }

    const block = [];
    for (let j = i; j < lines.length; j += 1) {
      block.push(lines[j]);
      if (lines[j].includes("};")) {
        break;
      }
    }
    const product = block.join("\n").match(/PRODUCT_NAME = ([^;]+);/);
    results.push({
      name: product ? product[1] : "unknown",
      version: match[1],
    });
  }

  return results;
}

/**
 * @param {string} pbxproj
 * @param {string} [minimum]
 * @returns {{ name: string, version: string }[]}
 */
function findPodDeploymentTargetsBelow(pbxproj, minimum = "15.0") {
  const minimumValue = Number(minimum);
  return readPodDeploymentTargets(pbxproj).filter(
    (target) => Number(target.version) < minimumValue,
  );
}

module.exports = {
  IOS_POD_DEPLOYMENT_TARGET,
  PODFILE_DEPLOYMENT_TARGET_TAG,
  applyPodDeploymentTargetToPodfile,
  readPodDeploymentTargets,
  findPodDeploymentTargetsBelow,
};
