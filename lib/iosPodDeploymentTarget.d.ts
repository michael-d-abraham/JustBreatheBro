export const IOS_POD_DEPLOYMENT_TARGET: "15.1";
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
