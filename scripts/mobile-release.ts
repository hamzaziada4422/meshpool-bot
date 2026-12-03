import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { emitKeypressEvents } from "node:readline";
import {
  appVersion,
  assertCleanTree,
  type FileChange,
  MOBILE_FEATURES_CONFIG_FILE,
  olderInReview,
  openPullRequest,
  pendingFragments,
  publishPlan,
  pullRequestBody,
  readText,
  run,
  skipPlan,
  startBranch,
} from "./mobile-release-steps";
import {
  formatStoreDates,
  MOBILE_CHANGELOG,
  MOBILE_STORE_NAMES,
  MOBILE_STORES,
  MOBILE_VERSION_FILES,
  type MobileStore,
  mobileVersions,
  SKIPPED,
} from "./release-notes";

const BOLD = (text: string) => `\u001b[1m${text}\u001b[22m`;
const DIM = (text: string) => `\u001b[2m${text}\u001b[22m`;

interface Choice<T> {
  key: string;
  label: string;
  value: T;
}

function readKey(): Promise<string> {
  return new Promise((resolve) => {
    emitKeypressEvents(process.stdin);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.once("keypress", (text: string | undefined, key: { name?: string; ctrl?: boolean }) => {
      process.stdin.setRawMode(false);
      process.stdin.pause();
      if (key.ctrl && key.name === "c") process.exit(130);
      resolve(key.name === "return" ? "\r" : (text ?? ""));
    });
  });
}

async function choose<T>(title: string, choices: readonly Choice<T>[]): Promise<T> {
  process.stdout.write(`\n${BOLD(title)}\n`);
  for (const choice of choices) process.stdout.write(`  ${BOLD(choice.key)}  ${choice.label}\n`);
  for (;;) {
    const pressed = await readKey();
    const choice = pressed === "\r" ? choices[0] : choices.find((candidate) => candidate.key === pressed.toLowerCase());
    if (choice !== undefined) {
      process.stdout.write(DIM(`  > ${choice.label}\n`));
      return choice.value;
    }
  }
}

const numbered = <T>(items: readonly { label: string; value: T }[], back = "Back"): Choice<T | undefined>[] => [
  ...items.slice(0, 9).map((item, index) => ({ key: String(index + 1), ...item })),
  { key: "0", label: back, value: undefined },
];

async function confirm(question: string): Promise<boolean> {
  return (await choose(question, numbered([{ label: "Yes", value: true }], "No"))) === true;
}

function storeChoices(stores: readonly MobileStore[] = MOBILE_STORES): { label: string; value: MobileStore[] }[] {
  return [
    ...stores.map((store) => ({ label: MOBILE_STORE_NAMES[store], value: [store] })),
    ...(stores.length > 1 ? [{ label: "iOS and Android", value: [...stores] }] : []),
  ];
}

async function overview(): Promise<void> {
  const versions = mobileVersions(readText(MOBILE_CHANGELOG)).slice(0, 4);
  const cell = (state: string | undefined) => (state ?? "In review").padEnd(22);
  process.stdout.write(`\n${BOLD("OpenBot mobile release")}   ${DIM(`version in app.json: ${appVersion()}`)}\n\n`);
  process.stdout.write(`  ${"Version".padEnd(10)}${"iOS".padEnd(22)}Android\n`);
  for (const { version, dates } of versions) {
    process.stdout.write(`  ${version.padEnd(10)}${cell(dates.ios)}${cell(dates.android)}\n`);
  }
}

async function onBranch(name: string, step: (branch: string) => Promise<string | undefined>): Promise<void> {
  assertCleanTree();
  const original = run("git", ["branch", "--show-current"]);
  const branch = startBranch(name);
  let url: string | undefined;
  try {
    url = await step(branch);
  } finally {
    const committed = run("git", ["rev-parse", "HEAD"]) !== run("git", ["rev-parse", "origin/main"]);
    if (run("git", ["status", "--porcelain"]) === "") {
      run("git", ["switch", "--quiet", original]);
      if (url === undefined && !committed) run("git", ["branch", "--quiet", "-D", branch]);
      if (url === undefined && committed) {
        process.stdout.write(`\nThe branch ${branch} keeps the commit. Push it and open the PR by hand.\n`);
      }
    } else {
      process.stdout.write(`\nThe branch ${branch} has changes that are not committed. It stays checked out.\n`);
    }
  }
  if (url !== undefined) process.stdout.write(`\n${BOLD("Pull request:")} ${url}\n`);
}

async function chooseMerge(): Promise<boolean | undefined> {
  return choose(
    "Open the pull request?",
    numbered(
      [
        { label: "Make the branch, commit, push and open the PR", value: false },
        { label: "The same, and turn on auto-merge (squash)", value: true },
      ],
      "Cancel",
    ),
  );
}

function showChanges(changes: readonly FileChange[], extra: readonly string[] = []): void {
  process.stdout.write("\n");
  for (const change of changes) process.stdout.write(`  ${change.path.padEnd(52)}${change.summary}\n`);
  for (const line of extra) process.stdout.write(`  ${line}\n`);
}

async function prepare(): Promise<void> {
  const increment = await choose(
    "Prepare a new version",
    numbered([
      { label: "Patch", value: "patch" },
      { label: "Minor", value: "minor" },
      { label: "Major", value: "major" },
    ]),
  );
  if (increment === undefined) return;
  process.stdout.write(`\n${pendingFragments()} notes wait in apps/mobile/changelog.d on this checkout.\n`);
  const autoMerge = await chooseMerge();
  if (autoMerge === undefined) return;
  await onBranch(`mobile-release/prepare-${increment}`, async () => {
    const fragments = pendingFragments();
    const result = spawnSync("bun", ["scripts/prepare-release.ts", increment, "--mobile"], { stdio: "inherit" });
    if (result.status !== 0) throw new Error("prepare-release.ts stopped. Nothing was committed.");
    const version = appVersion();
    return openPullRequest({
      title: `release: prepare the mobile app v${version}`,
      autoMerge,
      paths: [MOBILE_CHANGELOG, ...MOBILE_VERSION_FILES, "bun.lock", "apps/mobile/changelog.d"],
      body: pullRequestBody({
        linked: "None. Release preparation.",
        changed: [
          `Ran \`bun scripts/prepare-release.ts ${increment} --mobile\`. It moved ${fragments} \`apps/mobile/changelog.d/\` fragments into \`## [${version}] - In review\` in \`${MOBILE_CHANGELOG}\`.`,
          `Set the version to ${version} in \`apps/mobile/app.json\`, \`apps/mobile/package.json\` and \`bun.lock\`.`,
        ],
        surfaces: `mobile changelog and version only. \`/changelog\` does not show ${version} until a store makes it available.`,
        verification:
          "The pre-commit hook passed (Biome, release notes check, UI check, and the typecheck projects that `bun.lock` selects)",
        next: "Upgrade safety: not audited by the menu. Run the `release-upgrade-safety` audit before the build.\n\nAfter merge: build with `bun run mobile:release` (2).",
      }),
    });
  });
}

async function build(): Promise<void> {
  run("git", ["fetch", "origin", "main"]);
  const remote = JSON.parse(run("git", ["show", `origin/main:${MOBILE_VERSION_FILES[0]}`]));
  process.stdout.write(`\nmain on GitHub has version ${BOLD(String(remote?.expo?.version))}.\n`);
  const stores = await choose("Build and send to the stores", numbered(storeChoices()));
  if (stores === undefined) return;
  for (const store of stores) {
    const workflow = store === "ios" ? "release-ios.yml" : "release-android.yml";
    run("gh", ["workflow", "run", workflow, "--ref", "main"]);
    process.stdout.write(`Started ${workflow}. Follow it with: gh run list --workflow ${workflow}\n`);
  }
}

async function published(): Promise<void> {
  const stores = await choose("Which store made the build available?", numbered(storeChoices()));
  if (stores === undefined) return;
  const changelog = readText(MOBILE_CHANGELOG);
  const candidates = mobileVersions(changelog)
    .filter(({ dates }) => stores.every((store) => dates[store] === undefined || dates[store] === SKIPPED))
    .slice(0, 9);
  const version = await choose(
    "Which version?",
    numbered(
      candidates.map(({ version, dates }) => ({ label: `${version}  (${formatStoreDates(dates)})`, value: version })),
    ),
  );
  if (version === undefined) return;
  const older = stores.flatMap((store) =>
    olderInReview(changelog, version, store).map((older) => `${older} on ${MOBILE_STORE_NAMES[store]}`),
  );
  const skipOlder =
    older.length > 0 &&
    (await confirm(`${older.join(", ")} still in review. ${version} replaces it. Mark it as skipped?`));

  const names = stores.map((store) => MOBILE_STORE_NAMES[store]).join(" and ");
  await onBranch(`mobile-release/v${version}-${stores.join("-")}`, async () => {
    const plan = publishPlan(version, stores, skipOlder);
    showChanges(plan.changes);
    const autoMerge = await chooseMerge();
    if (autoMerge === undefined) return undefined;
    for (const change of plan.changes) writeFileSync(change.path, change.text);
    const changed = [
      `\`${MOBILE_CHANGELOG}\`: ${plan.changes[0]?.summary ?? ""}.`,
      ...(plan.changes.some((change) => change.path === MOBILE_FEATURES_CONFIG_FILE)
        ? [
            `\`${MOBILE_FEATURES_CONFIG_FILE}\`: ${plan.changes.find((change) => change.path === MOBILE_FEATURES_CONFIG_FILE)?.summary}. This takes effect with the Worker deploy after the merge.`,
          ]
        : []),
    ];
    return openPullRequest({
      title: `Mark the mobile app ${version} available on ${names}, and turn on its cloud servers and browser flags`,
      autoMerge,
      paths: plan.changes.map((change) => change.path),
      body: pullRequestBody({
        linked: "None. Release step.",
        changed,
        surfaces:
          "`apps/auth-api` (mobile feature flags and newest versions), mobile changelog. No release notes: this PR records a release.",
        verification: "The pre-commit hook passed",
      }),
    });
  });
}

async function skip(): Promise<void> {
  const changelog = readText(MOBILE_CHANGELOG);
  const entries = mobileVersions(changelog).flatMap(({ version, dates }) =>
    MOBILE_STORES.flatMap((store) =>
      dates[store] === undefined
        ? [
            {
              label: `Mark ${version} as skipped on ${MOBILE_STORE_NAMES[store]}`,
              value: { version, store, undo: false },
            },
          ]
        : dates[store] === SKIPPED
          ? [
              {
                label: `Mark ${version} as in review again on ${MOBILE_STORE_NAMES[store]}`,
                value: { version, store, undo: true },
              },
            ]
          : [],
    ),
  );
  if (entries.length === 0) {
    process.stdout.write("\nNo version is in review or skipped.\n");
    return;
  }
  const entry = await choose("Which version?", numbered(entries));
  if (entry === undefined) return;
  const changes = skipPlan(entry.version, entry.store, entry.undo);
  showChanges(changes);
  const autoMerge = await chooseMerge();
  if (autoMerge === undefined) return;
  const name = MOBILE_STORE_NAMES[entry.store];
  await onBranch(`mobile-release/v${entry.version}-${entry.undo ? "unskip" : "skip"}-${entry.store}`, async () => {
    const next = skipPlan(entry.version, entry.store, entry.undo);
    for (const change of next) writeFileSync(change.path, change.text);
    return openPullRequest({
      title: entry.undo
        ? `Show the mobile app ${entry.version} as in review on ${name} again`
        : `Mark the mobile app ${entry.version} as skipped on ${name}`,
      autoMerge,
      paths: next.map((change) => change.path),
      body: pullRequestBody({
        linked: "None. Release step.",
        changed: [
          `\`${MOBILE_CHANGELOG}\`: ${next[0]?.summary ?? ""}.`,
          entry.undo
            ? `\`/changelog\` shows ${name} as in review for ${entry.version} again.`
            : `${name} will not ship ${entry.version}, because a newer version replaced it. \`/changelog\` shows it as skipped.`,
        ],
        surfaces: "mobile changelog and `/changelog`. No release notes: this PR records a release.",
        verification: "The pre-commit hook passed",
      }),
    });
  });
}

if (!process.stdin.isTTY) {
  process.stderr.write(
    "bun run mobile:release needs a terminal. See the commands at the top of scripts/mobile-release.ts.\n",
  );
  process.exit(1);
}

const STEPS = {
  prepare,
  build,
  published,
  skip,
} as const;

for (;;) {
  await overview();
  const step = await choose(
    "Select a step",
    numbered(
      [
        { label: "Prepare a new version (patch, minor, major)", value: "prepare" as const },
        { label: "Build and send to TestFlight or Google Play", value: "build" as const },
        { label: "Mark a version as available in a store", value: "published" as const },
        { label: "Mark a version as skipped, or in review again", value: "skip" as const },
      ],
      "Exit",
    ),
  );
  if (step === undefined) break;
  try {
    await STEPS[step]();
  } catch (error) {
    process.stdout.write(`\n${error instanceof Error ? error.message : String(error)}\n`);
  }
}
