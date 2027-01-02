#!/usr/bin/env node
// Unified DWU, v2, v4, fuel, and Test262-runner suite executor (Kova 0.5.3+).
// Runs existing DWU wrapper scripts verbatim (preserving fmt, skip-rejection, and
// --sanitize=mem contracts). Only exit-1/2 failures matching a suite's declared
// expectedDiagnosticRegex are classified as blocked_kova_052_port; timeouts,
// crashes, missing files, traps, and unexpected diagnostics are hard FAIL.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const MANIFEST_PATH = path.join(ROOT, "tests", "dwu_manifest.json");

function parseArgs(argv) {
  const opts = { jsonOut: null, skipKova: false, strictKova: false, kovaBin: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--json-out") opts.jsonOut = path.resolve(process.cwd(), argv[++i]);
    else if (arg === "--skip-kova") opts.skipKova = true;
    else if (arg === "--strict-kova") opts.strictKova = true;
    else if (arg === "--kova-bin") opts.kovaBin = argv[++i];
    else if (arg === "--help" || arg === "-h") {
      console.log("usage: node scripts/run_dwu_suite.mjs [--kova-bin <path>] [--strict-kova] [--skip-kova] [--json-out <path>]");
      process.exit(0);
    } else {
      throw new Error(`unknown argument: ${arg}`);
    }
  }
  return opts;
}

function resolveKova(override) {
  const candidate = override || process.env.KOVA_BIN || process.env.KEEL_BIN || process.env.KEELC || "kova";
  const check = spawnSync(candidate, ["--version"], { encoding: "utf8", timeout: 10000 });
  if (check.error || check.status !== 0) return null;
  return { bin: candidate, version: (check.stdout || check.stderr || "").trim() };
}

function parseNodeCounts(output) {
  const testsMatch = output.match(/^(?:ℹ|#)\s*tests\s+(\d+)/m);
  const passMatch = output.match(/^(?:ℹ|#)\s*pass\s+(\d+)/m);
  const failMatch = output.match(/^(?:ℹ|#)\s*fail\s+(\d+)/m);
  const skippedMatch = output.match(/^(?:ℹ|#)\s*skipped\s+(\d+)/m);
  const hasSummary = Boolean(testsMatch && passMatch && failMatch);
  return {
    hasSummary,
    tests: testsMatch ? Number(testsMatch[1]) : 0,
    pass: passMatch ? Number(passMatch[1]) : 0,
    fail: failMatch ? Number(failMatch[1]) : 0,
    skipped: skippedMatch ? Number(skippedMatch[1]) : 0,
  };
}

function firstDiagnostic(output) {
  const lines = output.split(/\r?\n/);
  for (const line of lines) {
    if (/\[E\d+\]|error\[|error:|undefined symbol|Error:|FAIL/.test(line)) return line.trim();
  }
  return lines.find((line) => line.trim().length > 0)?.trim() ?? "";
}

function evaluateNodeResult(suite, res) {
  const output = `${res.stdout || ""}\n${res.stderr || ""}`;
  const counts = parseNodeCounts(output);
  const allowSkipped = suite.allowSkipped === true;
  let failureReason = "";

  if (res.error) {
    failureReason = `spawn error: ${res.error.message}`;
  } else if (res.signal) {
    failureReason = `terminated by signal ${res.signal}`;
  } else if (res.status !== 0) {
    failureReason = firstDiagnostic(output) || `exited with code ${res.status}`;
  } else if (!counts.hasSummary) {
    failureReason = "missing recognized Node test summary (tests/pass/fail)";
  } else if (counts.pass <= 0) {
    failureReason = `Node suite reported 0 passing tests (tests=${counts.tests}, skipped=${counts.skipped})`;
  } else if (counts.fail !== 0) {
    failureReason = `Node suite reported ${counts.fail} failing test(s)`;
  } else if (!allowSkipped && counts.skipped !== 0) {
    failureReason = `Node suite reported ${counts.skipped} skipped test(s)`;
  }

  return {
    ok: failureReason === "",
    counts,
    detail: failureReason === ""
      ? `${counts.pass} passed, ${counts.fail} failed, ${counts.skipped} skipped`
      : failureReason,
  };
}

function runNodeSuite(suite) {
  const started = process.hrtime.bigint();
  const res = spawnSync(suite.command[0], suite.command.slice(1), {
    cwd: ROOT,
    encoding: "utf8",
    timeout: 120000,
    maxBuffer: 16 * 1024 * 1024,
  });
  const durationMs = Math.round(Number(process.hrtime.bigint() - started) / 1e6);
  const evaluated = evaluateNodeResult(suite, res);
  return {
    id: suite.id,
    kind: suite.kind,
    expectedStatus: suite.expectedStatus,
    status: evaluated.ok ? "pass" : "fail",
    durationMs,
    counts: evaluated.counts,
    detail: evaluated.detail,
  };
}

const DEFAULT_FORBIDDEN_DIAGNOSTIC_REGEX =
  /runtime trap|panic|segmentation fault|bus error|command not found|No such file or directory|permission denied|\[FAIL\]|Assertion(?:Error| failed)|undefined symbol|ETIMEDOUT/i;

function classifyFailure(suite, execution, opts = {}) {
  if (opts.strictKova) return "fail";
  if (suite.expectedStatus !== "blocked_kova_052_port") return "fail";
  if (!execution || execution.spawnError || execution.timedOut || execution.signal) return "fail";
  if (execution.code !== 1 && execution.code !== 2) return "fail";
  if (typeof suite.expectedDiagnosticRegex !== "string" || suite.expectedDiagnosticRegex.length === 0) {
    return "fail";
  }
  const output = execution.output ?? "";
  if (DEFAULT_FORBIDDEN_DIAGNOSTIC_REGEX.test(output)) {
    return "fail";
  }
  if (typeof suite.forbiddenDiagnosticRegex === "string" && suite.forbiddenDiagnosticRegex.length > 0) {
    try {
      if (new RegExp(suite.forbiddenDiagnosticRegex, "i").test(output)) return "fail";
    } catch {
      return "fail";
    }
  }
  let pattern;
  try {
    pattern = new RegExp(suite.expectedDiagnosticRegex);
  } catch {
    return "fail";
  }
  return pattern.test(output) ? "blocked_kova_052_port" : "fail";
}

function buildWrapperEnv(kova) {
  const env = { ...process.env, KOVA_BIN: kova.bin, KEELC: kova.bin };
  if (!env.UNICODE_PROPERTIES_DIR && env.KOVA_STD_DIR) {
    const candidate = path.join(env.KOVA_STD_DIR, "unicode", "properties");
    if (fs.existsSync(path.join(candidate, "properties.kova")) && fs.existsSync(path.join(candidate, "tables.kova"))) {
      env.UNICODE_PROPERTIES_DIR = candidate;
    }
  }
  return env;
}

function runWrapperSuite(suite, kova, opts) {
  if (opts.skipKova) {
    return {
      id: suite.id,
      kind: suite.kind,
      expectedStatus: suite.expectedStatus,
      status: "not_run",
      durationMs: 0,
      detail: "skipped via --skip-kova (explicitly reported, not counted as pass)",
    };
  }
  if (!kova) {
    return {
      id: suite.id,
      kind: suite.kind,
      expectedStatus: suite.expectedStatus,
      status: "fail",
      durationMs: 0,
      detail: "kova binary not found in environment",
    };
  }
  const started = process.hrtime.bigint();
  const res = spawnSync(suite.command[0], suite.command.slice(1), {
    cwd: ROOT,
    encoding: "utf8",
    timeout: 180000,
    maxBuffer: 16 * 1024 * 1024,
    env: buildWrapperEnv(kova),
  });
  const durationMs = Math.round(Number(process.hrtime.bigint() - started) / 1e6);
  const output = `${res.stdout || ""}\n${res.stderr || ""}`;
  const execution = {
    code: res.status,
    signal: res.signal ?? null,
    spawnError: res.error ?? null,
    timedOut: res.error?.code === "ETIMEDOUT",
    output,
  };
  const ok = !execution.spawnError && !execution.timedOut && !execution.signal && execution.code === 0;
  const status = ok ? "pass" : classifyFailure(suite, execution, opts);
  const lastLine = (res.stdout || "").trim().split(/\r?\n/).filter(Boolean).at(-1) || "";
  return {
    id: suite.id,
    kind: suite.kind,
    expectedStatus: suite.expectedStatus,
    status,
    exitCode: res.status,
    durationMs,
    passCount: ok ? 1 : 0,
    errorCategory: ok ? null : (status === "blocked_kova_052_port" ? suite.errorCategory : "unexpected_failure"),
    detail: ok
      ? (lastLine || "passed")
      : (execution.spawnError
          ? `spawn error: ${execution.spawnError.message}`
          : execution.signal
            ? `terminated by signal ${execution.signal}`
            : (firstDiagnostic(output) || `exited with code ${res.status}`)),
  };
}

function runKovaSuite(suite, kova, opts) {
  if (opts.skipKova) {
    return {
      id: suite.id,
      kind: suite.kind,
      expectedStatus: suite.expectedStatus,
      status: "not_run",
      durationMs: 0,
      files: suite.files,
      detail: "skipped via --skip-kova (explicitly reported, not counted as pass)",
    };
  }
  if (!kova) {
    return {
      id: suite.id,
      kind: suite.kind,
      expectedStatus: suite.expectedStatus,
      status: "fail",
      durationMs: 0,
      files: suite.files,
      detail: "kova binary not found in environment",
    };
  }

  const subcmd = suite.kind === "kova_run" ? "run" : "test";
  const modes = subcmd === "test" && suite.requireSanitizeMem
    ? [["test"], ["test", "--sanitize=mem"]]
    : [[subcmd]];
  const started = process.hrtime.bigint();
  const fileResults = [];
  let allPassed = true;
  let allFailuresBlocked = true;
  let totalAssertions = 0;

  for (const modeArgs of modes) {
    for (const file of suite.files) {
      const res = spawnSync(kova.bin, [...modeArgs, file], {
        cwd: ROOT,
        encoding: "utf8",
        timeout: 120000,
        maxBuffer: 16 * 1024 * 1024,
      });
      const output = `${res.stdout || ""}\n${res.stderr || ""}`;
      const execution = {
        code: res.status,
        signal: res.signal ?? null,
        spawnError: res.error ?? null,
        timedOut: res.error?.code === "ETIMEDOUT",
        output,
      };
      const ok = !execution.spawnError && !execution.timedOut && !execution.signal && execution.code === 0;
      const passCount = subcmd === "test" ? (output.match(/^\[PASS\]/gm) || []).length : (ok ? 1 : 0);
      const skipCount = subcmd === "test" ? (output.match(/\[SKIP\]/gm) || []).length : 0;
      if (subcmd === "test" && ok && (passCount === 0 || skipCount > 0)) {
        allPassed = false;
        allFailuresBlocked = false;
        fileResults.push({
          file,
          mode: modeArgs.join(" "),
          ok: false,
          exitCode: res.status,
          passCount,
          skipCount,
          diagnostic: passCount === 0
            ? "kova test reported 0 [PASS] assertions"
            : `kova test reported ${skipCount} [SKIP] test(s)`,
        });
        continue;
      }
      if (!ok) {
        allPassed = false;
        if (classifyFailure(suite, execution, opts) !== "blocked_kova_052_port") {
          allFailuresBlocked = false;
        }
      }
      totalAssertions += passCount;
      const lastLine = (res.stdout || "").trim().split(/\r?\n/).filter(Boolean).at(-1) || "";
      fileResults.push({
        file,
        mode: modeArgs.join(" "),
        ok,
        exitCode: res.status,
        passCount,
        skipCount,
        diagnostic: ok ? lastLine : firstDiagnostic(output),
      });
    }
  }

  const durationMs = Math.round(Number(process.hrtime.bigint() - started) / 1e6);
  const firstFail = fileResults.find((r) => !r.ok);
  const status = allPassed
    ? "pass"
    : (allFailuresBlocked ? "blocked_kova_052_port" : "fail");
  return {
    id: suite.id,
    kind: suite.kind,
    expectedStatus: suite.expectedStatus,
    status,
    durationMs,
    passCount: totalAssertions,
    errorCategory: allPassed ? null : (status === "blocked_kova_052_port" ? suite.errorCategory : "unexpected_failure"),
    files: fileResults,
    detail: allPassed
      ? `${fileResults.length}/${fileResults.length} run(s) passed, ${totalAssertions} [PASS], 0 [SKIP]`
      : `${firstFail.file} (${firstFail.mode}): ${firstFail.diagnostic}`,
  };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  const kova = opts.skipKova ? null : resolveKova(opts.kovaBin);

  console.log(`==> DWU Suite Runner (manifest: ${manifest.suites.length} suites)`);
  console.log(`    Kova: ${kova ? `${kova.bin} (${kova.version})` : (opts.skipKova ? "not run (--skip-kova)" : "NOT FOUND")}`);

  const results = [];
  for (const suite of manifest.suites) {
    const result = suite.kind === "node"
      ? runNodeSuite(suite)
      : suite.kind === "wrapper"
        ? runWrapperSuite(suite, kova, opts)
        : runKovaSuite(suite, kova, opts);
    results.push(result);
    console.log(`  [${result.status.toUpperCase().padEnd(21)}] ${result.id} — ${result.detail}`);
  }

  const summary = {
    total: results.length,
    passed: results.filter((r) => r.status === "pass").length,
    failed: results.filter((r) => r.status === "fail").length,
    blockedKova052Port: results.filter((r) => r.status === "blocked_kova_052_port").length,
    notRun: results.filter((r) => r.status === "not_run").length,
    unexpectedPasses: results.filter((r) => r.expectedStatus === "blocked_kova_052_port" && r.status === "pass").length,
    nodeTestsPassed: results
      .filter((r) => r.kind === "node")
      .reduce((acc, r) => acc + (r.counts?.pass ?? 0), 0),
    nodeTestsSkipped: results
      .filter((r) => r.kind === "node")
      .reduce((acc, r) => acc + (r.counts?.skipped ?? 0), 0),
  };

  console.log(
    `\nSummary: ${summary.passed} passed (${summary.nodeTestsPassed} Node tests, ${summary.nodeTestsSkipped} skipped), ` +
    `${summary.failed} failed, ${summary.blockedKova052Port} blocked_kova_052_port, ${summary.notRun} not_run (total ${summary.total})`,
  );

  if (summary.unexpectedPasses > 0) {
    console.log(`Note: ${summary.unexpectedPasses} suite(s) marked blocked_kova_052_port now pass — update tests/dwu_manifest.json!`);
  }

  if (opts.jsonOut) {
    fs.mkdirSync(path.dirname(opts.jsonOut), { recursive: true });
    fs.writeFileSync(opts.jsonOut, `${JSON.stringify({
      schema: "kova.script.dwu_report.v2",
      generatedAt: new Date().toISOString(),
      kova,
      summary,
      results,
    }, null, 2)}\n`, "utf8");
    console.log(`JSON report: ${opts.jsonOut}`);
  }

  if (summary.failed > 0) process.exitCode = 1;
}

const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (IS_MAIN) {
  main();
}

export {
  classifyFailure,
  evaluateNodeResult,
  parseNodeCounts,
};
