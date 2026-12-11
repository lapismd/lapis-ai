import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { test } from "node:test";
import { verifyValidatorCanonicalIntake } from "./check-canonical-intake.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const fixture = JSON.parse(
  gunzipSync(
    readFileSync(
      new URL("../fixtures/validator-intake.json.gz", import.meta.url),
    ),
  ),
);
const policyBytes = read(
  "../../.github/dependency-automation/canonical-intake.json",
);
const policy = JSON.parse(policyBytes);
function input() {
  const documents = Object.fromEntries(
    policy.chapters.map((path) => [
      path,
      `# Contract\n\n<!-- dependency-intake:${policy.slot}:start -->\n\nDependency versions and integrity are verified from manifests and lockfiles.\nRoutine version updates do not require changes to this specification contract.\n\n<!-- dependency-intake:${policy.slot}:end -->\n`,
    ]),
  );
  return {
    before: structuredClone(fixture.before),
    files: structuredClone(fixture.after),
    policyBytes,
    basePolicyBytes: policyBytes,
    documents,
    baseDocuments: structuredClone(documents),
    changedFiles: Object.keys(fixture.after).filter(
      (p) => p !== "packages/ai/package.json",
    ),
  };
}
test("real SDK patch qualifies with unchanged contract-only chapters", () => {
  const d = input(),
    saved = structuredClone(d.documents);
  assert.equal(verifyValidatorCanonicalIntake(d).version, "0.2.1");
  assert.deepEqual(d.documents, saved);
});
for (const [name, mutate] of [
  [
    "manual prose",
    (d) => (d.documents[policy.chapters[0]] += "Manual change."),
  ],
  [
    "unknown contract",
    (d) =>
      (d.documents[policy.chapters[0]] = d.documents[
        policy.chapters[0]
      ].replace("Routine version", "Any")),
  ],
  [
    "duplicate slot",
    (d) => (d.documents[policy.chapters[0]] += d.documents[policy.chapters[0]]),
  ],
  ["mixed source", (d) => d.changedFiles.push("src/index.ts")],
  ["missing evidence", (d) => delete d.files["pnpm-lock.yaml"]],
])
  test("contract slots retain rejection of " + name, () => {
    const d = input();
    mutate(d);
    assert.throws(() => verifyValidatorCanonicalIntake(d));
  });
