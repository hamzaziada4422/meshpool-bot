import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  FRAGMENT_DIR,
  fragmentProblems,
  otaSectionProblems,
  releaseNotesProblems,
  unreleasedItems,
} from "./release-notes";

const staged = process.argv.includes("--staged");
const ota = process.argv.includes("--ota");
const versionFile = ota ? "apps/mobile/package.json" : "package.json";
const appJsonFile = "apps/mobile/app.json";
const changelogFile = ota ? "apps/mobile/CHANGELOG.md" : "CHANGELOG.md";
const product = "Meshpool Bot";

const show = (object: string): string | undefined => {
  try {
    return execFileSync("git", ["show", object], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch {
    return undefined;
  }
};

const fragmentsFlag = process.argv.indexOf("--fragments");
if (fragmentsFlag !== -1) {
  const problems = process.argv
    .slice(fragmentsFlag + 1)
    .flatMap((path) =>
      fragmentProblems((staged ? show(`:${path}`) : readFileSync(path, "utf8")) ?? "").map(
        (problem) => `- ${path}: ${problem}`,
      ),
    );
  if (problems.length > 0) {
    process.stderr.write(
      ["These release notes are not ready:", ...problems, "", "See docs/RELEASING.md#release-notes.", ""].join("\n"),
    );
    process.exit(1);
  }
  process.exit(0);
}

function version(json: string | undefined): string | undefined {
  if (json === undefined) return undefined;
  const parsed = JSON.parse(json);
  const value = parsed?.version;
  return typeof value === "string" ? value : undefined;
}

function appJsonVersion(json: string | undefined): string | undefined {
  if (json === undefined) return undefined;
  const parsed = JSON.parse(json);
  const value = parsed?.expo?.version;
  return typeof value === "string" ? value : undefined;
}

const nextVersion = ota
  ? (appJsonVersion(staged ? show(`:${appJsonFile}`) : readFileSync(appJsonFile, "utf8")) ??
    version(staged ? show(`:${versionFile}`) : readFileSync(versionFile, "utf8")))
  : version(staged ? show(`:${versionFile}`) : readFileSync(versionFile, "utf8"));
if (nextVersion === undefined) {
  process.stderr.write(`${versionFile} has no version.\n`);
  process.exit(1);
}
if (
  staged &&
  version(show(`HEAD:${versionFile}`)) === nextVersion &&
  (show(`HEAD:${changelogFile}`) ?? "") === (show(`:${changelogFile}`) ?? "")
)
  process.exit(0);

const changelogText = (staged ? show(`:${changelogFile}`) : readFileSync(changelogFile, "utf8")) ?? "";
const problems = [
  ...releaseNotesProblems(changelogText, nextVersion, { storeReview: ota }),
  ...(ota ? otaSectionProblems(changelogText) : []),
];
if (problems.length > 0) {
  process.stderr.write(
    [
      `The release notes for ${product} ${nextVersion} are not ready:`,
      ...problems.map((problem) => `- ${problem}`),
      "",
      `Write them in ${changelogFile} before the release. See docs/RELEASING.md#release-notes.`,
      "",
    ].join("\n"),
  );
  process.exit(1);
}

if (process.argv.includes("--no-pending")) {
  const fragmentDir = FRAGMENT_DIR;
  const fragments = existsSync(fragmentDir)
    ? readdirSync(fragmentDir, { recursive: true, encoding: "utf8" })
        .filter((name) => name.endsWith(".md") && name !== "README.md")
        .map((name) => join(fragmentDir, name))
    : [];
  const unreleased = unreleasedItems(readFileSync(changelogFile, "utf8"));
  if (fragments.length > 0 || unreleased.length > 0) {
    process.stderr.write(
      [
        `These notes have no version. ${product} ${nextVersion} is already released:`,
        ...fragments.map((path) => `- ${path}`),
        ...(unreleased.length > 0 ? [`- ${unreleased.length} items under "## [Unreleased]" in ${changelogFile}`] : []),
        "",
        "Run bun run release:patch (or minor, major) first.",
        "",
      ].join("\n"),
    );
    process.exit(1);
  }
}
