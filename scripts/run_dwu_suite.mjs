#!/usr/bin/env node
// Unified DWU, v2, v4, fuel, and Test262-runner suite executor (Kova 0.5.2+).
// Never silently skips suites: reports exact pass, fail, and blocked_kova_052_port status.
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
  const pass = Number(output.match(/^(?:ℹ|#)\s*pass\s+(\d+)/m)?.[1] ?? 0);
  const fail = Number(output.match(/^(?:ℹ|#)\s*fail\s+(\d+)/m)?.[1] ?? 0);
  const skipped = Number(output.match(/^(?:ℹ|#)\s*skipped\s+(\d+)/m)?.[1] ?? 0);
  return { pass, fail, skipped };
}

function firstDiagnostic(output) {
  const lines = output.split(/\r?\n/);
  for (const line of lines) {
    if (/\[E\d+\]|error\[|error:|undefined symbol|Error:|FAIL/.test(line)) return line.trim();
  }
  return lines.find((line) => line.trim().length > 0)?.trim() ?? "";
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
  const output = `${res.stdout || ""}\n${res.stderr || ""}`;
  const counts = parseNodeCounts(output);
  const ok = !res.error && res.status === 0 && counts.fail === 0;
  return {
    id: suite.id,
    kind: suite.kind,
    expectedStatus: suite.expectedStatus,
    status: ok ? "pass" : "fail",
    durationMs,
    counts,
    detail: ok ? `${counts.pass} passed, ${counts.fail} failed` : firstDiagnostic(output),
  };
}

function classifyFailure(suite, opts) {
  if (!opts.strictKova && suite.expectedStatus === "blocked_kova_052_port") {
    return "blocked_kova_052_port";
  }
  return "fail";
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
      status: classifyFailure(suite, opts),
      durationMs: 0,
      detail: suite.reason || "kova binary not found in environment",
    };
  }
  const started = process.hrtime.bigint();
  const res = spawnSync(suite.command[0], suite.command.slice(1), {
    cwd: ROOT,
    encoding: "utf8",
    timeout: 120000,
    maxBuffer: 16 * 1024 * 1024,
    env: { ...process.env, KOVA_BIN: kova.bin, KEELC: kova.bin },
  });
  const durationMs = Math.round(Number(process.hrtime.bigint() - started) / 1e6);
  const output = `${res.stdout || ""}\n${res.stderr || ""}`;
  const ok = !res.error && res.status === 0;
  const lastLine = (res.stdout || "").trim().split(/\r?\n/).filter(Boolean).at(-1) || "";
  return {
    id: suite.id,
    kind: suite.kind,
    expectedStatus: suite.expectedStatus,
    status: ok ? "pass" : classifyFailure(suite, opts),
    durationMs,
    passCount: ok ? 1 : 0,
    errorCategory: ok ? null : (suite.errorCategory ?? null),
    detail: ok ? (lastLine || "passed") : firstDiagnostic(output),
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
      status: classifyFailure(suite, opts),
      durationMs: 0,
      files: suite.files,
      detail: suite.reason || "kova binary not found in environment",
    };
  }

  const subcmd = suite.kind === "kova_run" ? "run" : "test";
  const started = process.hrtime.bigint();
  const fileResults = [];
  let allPassed = true;
  let totalAssertions = 0;

  for (const file of suite.files) {
    const res = spawnSync(kova.bin, [subcmd, file], {
      cwd: ROOT,
      encoding: "utf8",
      timeout: 120000,
      maxBuffer: 16 * 1024 * 1024,
    });
    const output = `${res.stdout || ""}\n${res.stderr || ""}`;
    const ok = !res.error && res.status === 0;
    const passCount = subcmd === "test"
      ? (output.match(/^\[PASS\]/gm) || []).length
      : (ok ? 1 : 0);
    if (subcmd === "test" && ok && passCount === 0) {
      allPassed = false;
      fileResults.push({ file, ok: false, exitCode: res.status, passCount: 0, diagnostic: "kova test ran 0 [PASS] assertions" });
      continue;
    }
    if (!ok) allPassed = false;
    totalAssertions += passCount;
    const lastLine = (res.stdout || "").trim().split(/\r?\n/).filter(Boolean).at(-1) || "";
    fileResults.push({
      file,
      ok,
      exitCode: res.status,
      passCount,
      diagnostic: ok ? lastLine : firstDiagnostic(output),
    });
  }

  const durationMs = Math.round(Number(process.hrtime.bigint() - started) / 1e6);
  const firstFail = fileResults.find((r) => !r.ok);
  return {
    id: suite.id,
    kind: suite.kind,
    expectedStatus: suite.expectedStatus,
    status: allPassed ? "pass" : classifyFailure(suite, opts),
    durationMs,
    passCount: totalAssertions,
    errorCategory: allPassed ? null : (suite.errorCategory ?? null),
    files: fileResults,
    detail: allPassed
      ? `${fileResults.length}/${fileResults.length} file(s) passed`
      : `${firstFail.file}: ${firstFail.diagnostic}`,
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
  };

  console.log(
    `\nSummary: ${summary.passed} passed (${summary.nodeTestsPassed} Node tests), ${summary.failed} failed, ` +
    `${summary.blockedKova052Port} blocked_kova_052_port, ${summary.notRun} not_run (total ${summary.total})`,
  );

  if (summary.unexpectedPasses > 0) {
    console.log(`Note: ${summary.unexpectedPasses} suite(s) marked blocked_kova_052_port now pass — update tests/dwu_manifest.json!`);
  }

  if (opts.jsonOut) {
    fs.mkdirSync(path.dirname(opts.jsonOut), { recursive: true });
    fs.writeFileSync(opts.jsonOut, `${JSON.stringify({
      schema: "kova.script.dwu_report.v1",
      generatedAt: new Date().toISOString(),
      kova,
      summary,
      results,
    }, null, 2)}\n`, "utf8");
    console.log(`JSON report: ${opts.jsonOut}`);
  }

  if (summary.failed > 0) process.exitCode = 1;
}

main();
