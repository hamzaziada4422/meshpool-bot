import { writeFile } from "node:fs/promises";
import { isOneOf, isString } from "@openbot/contracts/runtime-values";
import { createOpenBotLogger } from "@openbot/logging";
import { appVersion, publishPlan } from "./mobile-release-steps";
import { MOBILE_STORE_NAMES, MOBILE_STORES } from "./release-notes";

const logger = createOpenBotLogger("publish-mobile-release");
const USAGE = "Usage: bun run mobile:release:published <ios|android|both> [--version x.y.z] [--skip-older]";

const args = process.argv.slice(2);
const versionFlag = args.indexOf("--version");
const requestedVersion = versionFlag === -1 ? undefined : args[versionFlag + 1];
const target = args.find((arg, index) => !arg.startsWith("--") && (versionFlag === -1 || index !== versionFlag + 1));
if (!isOneOf([...MOBILE_STORES, "both"] as const, target) || (versionFlag !== -1 && !isString(requestedVersion))) {
  throw new Error(USAGE);
}
const stores = target === "both" ? MOBILE_STORES : [target];
const version = requestedVersion ?? appVersion();

const plan = publishPlan(version, stores, args.includes("--skip-older"));
await Promise.all(plan.changes.map((change) => writeFile(change.path, change.text)));

logger.info(
  [
    `The mobile app v${version} is available on ${stores.map((store) => MOBILE_STORE_NAMES[store]).join(" and ")}.`,
    ...plan.changes.map((change) => `${change.path}: ${change.summary}.`),
    "Commit the files and merge them to main.",
  ].join(" "),
);
