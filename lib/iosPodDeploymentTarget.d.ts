export const IOS_POD_DEPLOYMENT_TARGET: "16.4";
export const PODFILE_DEPLOYMENT_TARGET_TAG: string;

export type PodDeploymentTarget = {
  name: string;
  version: string;
};

export function applyPodDeploymentTargetToPodfile(contents: string): string;
export function readPodDeploymentTargets(pbxproj: string): PodDeploymentTarget[];
export function findPodDeploymentTargetsBelow(
  pbxproj: string,
  minimum?: string,
): PodDeploymentTarget[];
