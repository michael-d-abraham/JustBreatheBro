import {
  applyPodDeploymentTargetToPodfile,
  findPodDeploymentTargetsBelow,
  IOS_POD_DEPLOYMENT_TARGET,
} from "@/lib/iosPodDeploymentTarget";

const PODFILE = `target 'JustBreatheBro' do
  post_install do |installer|
    react_native_post_install(
      installer,
      config[:reactNativePath],
      :mac_catalyst_enabled => false,
      :ccache_enabled => ccache_enabled?(podfile_properties),
    )
  end
end
`;

const LOW_RESOURCE_BUNDLES = `
		46EB2E000206E0 /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
				INFOPLIST_FILE = "Target Support Files/RNCAsyncStorage/ResourceBundle-RNCAsyncStorage_resources-RNCAsyncStorage-Info.plist";
				IPHONEOS_DEPLOYMENT_TARGET = 13.4;
				PRODUCT_NAME = RNCAsyncStorage_resources;
			};
			name = Debug;
		};
		46EB2E00021930 /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
				INFOPLIST_FILE = "Target Support Files/RNSVG/ResourceBundle-RNSVGFilters-RNSVG-Info.plist";
				IPHONEOS_DEPLOYMENT_TARGET = 12.4;
				PRODUCT_NAME = RNSVGFilters;
			};
			name = Debug;
		};
		46EB2E00023AA0 /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
				INFOPLIST_FILE = "Target Support Files/ReachabilitySwift/ResourceBundle-ReachabilitySwift-ReachabilitySwift-Info.plist";
				IPHONEOS_DEPLOYMENT_TARGET = 12.0;
				PRODUCT_NAME = ReachabilitySwift;
			};
			name = Debug;
		};
		46EB2E00026080 /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
				INFOPLIST_FILE = "Target Support Files/SDWebImage/ResourceBundle-SDWebImage-SDWebImage-Info.plist";
				IPHONEOS_DEPLOYMENT_TARGET = 9.0;
				PRODUCT_NAME = SDWebImage;
			};
			name = Debug;
		};
		46EB2E00026FB0 /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
				INFOPLIST_FILE = "Target Support Files/Sentry/ResourceBundle-Sentry-Sentry-Info.plist";
				IPHONEOS_DEPLOYMENT_TARGET = 11.0;
				PRODUCT_NAME = Sentry;
			};
			name = Debug;
		};
		46EB2E00026FB1 /* Debug */ = {
			isa = XCBuildConfiguration;
			buildSettings = {
				IPHONEOS_DEPLOYMENT_TARGET = 15.1;
				PRODUCT_NAME = JustBreatheBro;
			};
			name = Debug;
		};
`;

describe("applyPodDeploymentTargetToPodfile", () => {
  it("raises every pods target, including resource bundles, to 16.4", () => {
    const patched = applyPodDeploymentTargetToPodfile(PODFILE);
    expect(patched).toContain(
      `build_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '${IOS_POD_DEPLOYMENT_TARGET}'`,
    );
    expect(patched).toContain("installer.pods_project.targets.each");
  });

  it("is idempotent", () => {
    const once = applyPodDeploymentTargetToPodfile(PODFILE);
    expect(applyPodDeploymentTargetToPodfile(once)).toBe(once);
  });

  it("fails when the Podfile has no react_native_post_install call", () => {
    expect(() => applyPodDeploymentTargetToPodfile("target 'JustBreatheBro' do\nend\n")).toThrow(
      /react_native_post_install/,
    );
  });
});

describe("findPodDeploymentTargetsBelow", () => {
  it("catches the five resource bundles that Xcode 27 rejected below iOS 15.0", () => {
    expect(findPodDeploymentTargetsBelow(LOW_RESOURCE_BUNDLES)).toEqual([
      { name: "RNCAsyncStorage_resources", version: "13.4" },
      { name: "RNSVGFilters", version: "12.4" },
      { name: "ReachabilitySwift", version: "12.0" },
      { name: "SDWebImage", version: "9.0" },
      { name: "Sentry", version: "11.0" },
    ]);
  });

  it("returns nothing when every target is already 15.1", () => {
    const raised = LOW_RESOURCE_BUNDLES.replace(
      /IPHONEOS_DEPLOYMENT_TARGET = [0-9.]+;/g,
      "IPHONEOS_DEPLOYMENT_TARGET = 15.1;",
    );
    expect(findPodDeploymentTargetsBelow(raised)).toEqual([]);
  });
});
