const { withPodfile } = require("expo/config-plugins");

const { applyPodDeploymentTargetToPodfile } = require("../lib/iosPodDeploymentTarget");

/**
 * Raise every CocoaPods target, including resource bundles, to iOS 16.4.
 * `ios/` is generated; this plugin is the lasting native change from app.json.
 */
function withIosPodDeploymentTarget(config) {
  return withPodfile(config, (podfileConfig) => {
    podfileConfig.modResults.contents = applyPodDeploymentTargetToPodfile(
      podfileConfig.modResults.contents,
    );
    return podfileConfig;
  });
}

module.exports = withIosPodDeploymentTarget;
