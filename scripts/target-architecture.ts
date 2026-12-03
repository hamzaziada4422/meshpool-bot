const TARGET_ARCHITECTURES = ["arm64", "x64"] as const;

export type TargetArchitecture = (typeof TARGET_ARCHITECTURES)[number];

export function targetArchitecture(): TargetArchitecture {
  const value = process.env.OPENBOT_TARGET_ARCH || process.arch;
  const architecture = TARGET_ARCHITECTURES.find((candidate) => candidate === value);
  if (!architecture) throw new Error(`Meshpool Bot does not build for the ${value} architecture.`);
  return architecture;
}

export function buildsForHostArchitecture(): boolean {
  return targetArchitecture() === process.arch;
}
