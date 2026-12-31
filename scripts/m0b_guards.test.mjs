import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { parsePeakRssBytes } from "../benchmarks/bench_m0.mjs";
import { classifyFailure, evaluateNodeResult, parseNodeCounts } from "./run_dwu_suite.mjs";
import { loadAndDedupeCases, verifyManifestPins } from "./test262_runner.mjs";

const SAMPLE_BLOCKED_SUITE = {
  id: "sample_dwu",
  expectedStatus: "blocked_kova_052_port",
  expectedDiagnosticRegex: "\\[E0925\\] cannot import internal module `std\\.internal\\.rt`",
};

test("classifyFailure only marks expected 0.5.2 diagnostics as blocked_kova_052_port", () => {
  const matched = classifyFailure(SAMPLE_BLOCKED_SUITE, {
    code: 1,
    signal: null,
    spawnError: null,
    timedOut: false,
    output: "x/script/atom.kova:6:1: [E0925] cannot import internal module `std.internal.rt`\n",
  });
  assert.equal(matched, "blocked_kova_052_port");

  // Unexpected diagnostic must be hard FAIL
  assert.equal(classifyFailure(SAMPLE_BLOCKED_SUITE, {
    code: 1,
    signal: null,
    spawnError: null,
    timedOut: false,
    output: "Assertion failed: expected 1 got 2\n",
  }), "fail");

  // Runtime trap exit 101 must be hard FAIL
  assert.equal(classifyFailure(SAMPLE_BLOCKED_SUITE, {
    code: 101,
    signal: null,
    spawnError: null,
    timedOut: false,
    output: "[E0925] cannot import internal module `std.internal.rt`",
  }), "fail");

  // Timeout, signal, spawn error, and strictKova must all be hard FAIL
  assert.equal(classifyFailure(SAMPLE_BLOCKED_SUITE, {
    code: null,
    signal: "SIGKILL",
    spawnError: null,
    timedOut: true,
    output: "[E0925] cannot import internal module `std.internal.rt`",
  }), "fail");
  assert.equal(classifyFailure(SAMPLE_BLOCKED_SUITE, {
    code: null,
    signal: null,
    spawnError: new Error("ENOENT"),
    timedOut: false,
    output: "",
  }), "fail");
  assert.equal(classifyFailure(SAMPLE_BLOCKED_SUITE, {
    code: 1,
    signal: null,
    spawnError: null,
    timedOut: false,
    output: "[E0925] cannot import internal module `std.internal.rt`",
  }, { strictKova: true }), "fail");

  // Missing expectedDiagnosticRegex must never downgrade a failure
  assert.equal(classifyFailure({ id: "no_regex", expectedStatus: "blocked_kova_052_port" }, {
    code: 1,
    signal: null,
    spawnError: null,
    timedOut: false,
    output: "anything",
  }), "fail");

  // Panic / runtime trap / [FAIL] alongside expected diagnostic MUST be hard FAIL
  for (const badSuffix of [
    "keel runtime trap: index out of bounds",
    "panic: unreachable",
    "bash: kova: command not found",
    "cat: foo: No such file or directory",
    "[FAIL] regression_test",
  ]) {
    assert.equal(classifyFailure(SAMPLE_BLOCKED_SUITE, {
      code: 1,
      signal: null,
      spawnError: null,
      timedOut: false,
      output: `x/script/atom.kova:6:1: [E0925] cannot import internal module \`std.internal.rt\`\n${badSuffix}\n`,
    }), "fail", `must reject forbidden diagnostic: ${badSuffix}`);
  }

  // Exact full-output anchored fmt --check pattern matches clean drift only,
  // rejecting unrelated errors that happen to contain the banner and filename.
  const fmtSuite = {
    id: "dwu_090_property_escape",
    expectedStatus: "blocked_kova_052_port",
    expectedDiagnosticRegex: "^==> Checking formatting\\r?\\n/[^\\r\\n]+/src/regexp/property_escape/case_fold_data\\.kova\\s*$",
  };
  assert.equal(classifyFailure(fmtSuite, {
    code: 1,
    signal: null,
    spawnError: null,
    timedOut: false,
    output: "==> Checking formatting\n/tmp/repo/src/regexp/property_escape/case_fold_data.kova\n",
  }), "blocked_kova_052_port");
  assert.equal(classifyFailure(fmtSuite, {
    code: 1,
    signal: null,
    spawnError: null,
    timedOut: false,
    output: "==> Checking formatting\nsome unrelated error referencing src/regexp/property_escape/case_fold_data.kova\n",
  }), "fail");
  assert.equal(classifyFailure(fmtSuite, {
    code: 1,
    signal: null,
    spawnError: null,
    timedOut: false,
    output: "==> Checking formatting\n/tmp/repo/src/regexp/property_escape/case_fold_data.kova\nunexpected trailing error line\n",
  }), "fail");
});

test("evaluateNodeResult rejects zero tests, missing summary, and skipped tests", () => {
  const ok = evaluateNodeResult({}, {
    status: 0,
    signal: null,
    error: null,
    stdout: "ℹ tests 5\nℹ pass 5\nℹ fail 0\nℹ skipped 0\n",
    stderr: "",
  });
  assert.equal(ok.ok, true);
  assert.equal(ok.counts.pass, 5);
  assert.equal(ok.counts.skipped, 0);

  // Zero executed tests must fail
  const zero = evaluateNodeResult({}, {
    status: 0,
    signal: null,
    error: null,
    stdout: "ℹ tests 0\nℹ pass 0\nℹ fail 0\nℹ skipped 0\n",
    stderr: "",
  });
  assert.equal(zero.ok, false);
  assert.match(zero.detail, /0 passing tests/);

  // Missing summary must fail
  const noSummary = evaluateNodeResult({}, {
    status: 0,
    signal: null,
    error: null,
    stdout: "done\n",
    stderr: "",
  });
  assert.equal(noSummary.ok, false);
  assert.match(noSummary.detail, /missing recognized Node test summary/);

  // Skipped tests must fail unless allowSkipped is explicitly true
  const skipped = evaluateNodeResult({}, {
    status: 0,
    signal: null,
    error: null,
    stdout: "ℹ tests 3\nℹ pass 2\nℹ fail 0\nℹ skipped 1\n",
    stderr: "",
  });
  assert.equal(skipped.ok, false);
  assert.match(skipped.detail, /1 skipped/);
  assert.equal(parseNodeCounts("ℹ tests 3\nℹ pass 2\nℹ fail 0\nℹ skipped 1\n").skipped, 1);

  const allowedSkip = evaluateNodeResult({ allowSkipped: true }, {
    status: 0,
    signal: null,
    error: null,
    stdout: "ℹ tests 3\nℹ pass 2\nℹ fail 0\nℹ skipped 1\n",
    stderr: "",
  });
  assert.equal(allowedSkip.ok, true);
});

test("verifyManifestPins rejects missing and mismatched SHA-256 digests", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "m0b-sha-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const casePath = path.join(dir, "sample.js");
  const content = "/*---\ndescription: ok\n---*/\n1;\n";
  fs.writeFileSync(casePath, content, "utf8");
  const goodHash = crypto.createHash("sha256").update(content).digest("hex");

  const cases = [{ relativePath: "sample.js", absolutePath: casePath }];
  assert.deepEqual(verifyManifestPins(cases, {
    cases: ["sample.js"],
    minStandaloneCases: 1,
    sha256: { "sample.js": goodHash },
  }), []);

  const mismatch = verifyManifestPins(cases, {
    cases: ["sample.js"],
    minStandaloneCases: 1,
    sha256: { "sample.js": "0".repeat(64) },
  });
  assert.equal(mismatch.length, 1);
  assert.match(mismatch[0], /sha256 mismatch/);

  const missing = verifyManifestPins(cases, {
    cases: ["sample.js"],
    minStandaloneCases: 1,
    sha256: {},
  });
  assert.equal(missing.length, 1);
  assert.match(missing[0], /sha256 missing or invalid/);
});

test("loadAndDedupeCases rejects duplicate canonical --cases-dir and duplicate case IDs", (t) => {
  const rootA = fs.mkdtempSync(path.join(os.tmpdir(), "m0b-root-a-"));
  const rootB = fs.mkdtempSync(path.join(os.tmpdir(), "m0b-root-b-"));
  t.after(() => {
    fs.rmSync(rootA, { recursive: true, force: true });
    fs.rmSync(rootB, { recursive: true, force: true });
  });
  const body = "/*---\ndescription: case\n---*/\n1;\n";
  fs.writeFileSync(path.join(rootA, "dup.js"), body, "utf8");
  fs.writeFileSync(path.join(rootB, "dup.js"), body, "utf8");

  assert.throws(
    () => loadAndDedupeCases([{ casesDir: rootA, harnessDir: rootA }, { casesDir: rootA, harnessDir: rootA }], ""),
    /duplicate --cases-dir root/,
  );

  assert.throws(
    () => loadAndDedupeCases([{ casesDir: rootA, harnessDir: rootA }, { casesDir: rootB, harnessDir: rootB }], ""),
    /duplicate Test262 case identity across roots: dup\.js/,
  );
});

test("parsePeakRssBytes handles macOS time -l and Linux GNU time -v single-line formats", () => {
  const macStderr = [
    "        1.23 real         0.45 user         0.12 sys",
    "            41975808  maximum resident set size",
    "                   0  average shared memory size",
  ].join("\n");
  assert.equal(parsePeakRssBytes(macStderr, "darwin"), 41975808);
  assert.equal(parsePeakRssBytes(macStderr, "linux"), null);

  const linuxStderr = [
    "\tCommand being timed: \"./kova_script_bench\"",
    "\tUser time (seconds): 0.45",
    "\tMaximum resident set size (kbytes): 40992",
    "\tAverage resident set size (kbytes): 0",
  ].join("\n");
  assert.equal(parsePeakRssBytes(linuxStderr, "linux"), 40992 * 1024);
  assert.equal(parsePeakRssBytes(linuxStderr, "darwin"), null);

  // Must not match across newlines
  const crossLine = "\tMaximum resident set size (kbytes):\n40992\n";
  assert.equal(parsePeakRssBytes(crossLine, "linux"), null);
});
