#!/usr/bin/env node
// Repeatable --release benchmark harness for kova-pkg/script M0-B+.
// Measures warmup + repeated iterations with median, P95, and peak RSS (bytes).
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const BENCH_SOURCE = path.join(ROOT, "benchmarks", "kova_script_bench.kova");

function parseArgs(argv) {
  const opts = {
    kovaBin: process.env.KOVA_BIN || process.env.KEEL_BIN || process.env.KEELC || "kova",
    optFlag: "--release",
    runs: 3,
    jsonOut: null,
    markdownOut: null,
    baseline: null,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--kova-bin") opts.kovaBin = argv[++i];
    else if (arg === "--opt") opts.optFlag = argv[++i];
    else if (arg === "--runs") {
      opts.runs = Number(argv[++i]);
      if (!Number.isInteger(opts.runs) || opts.runs < 1) throw new Error("--runs must be >= 1");
    } else if (arg === "--json-out") opts.jsonOut = path.resolve(process.cwd(), argv[++i]);
    else if (arg === "--markdown-out") opts.markdownOut = path.resolve(process.cwd(), argv[++i]);
    else if (arg === "--baseline") opts.baseline = path.resolve(process.cwd(), argv[++i]);
    else if (arg === "--help" || arg === "-h") {
      console.log("usage: node benchmarks/bench_m0.mjs [--kova-bin <path>] [--opt --release|-O2] [--runs <n>] [--json-out <path>] [--markdown-out <path>] [--baseline <json>]");
      process.exit(0);
    } else {
      throw new Error(`unknown argument: ${arg}`);
    }
  }
  return opts;
}

function readCmd(cmd, args, cwd = ROOT) {
  const res = spawnSync(cmd, args, { cwd, encoding: "utf8", timeout: 15000 });
  if (res.error || res.status !== 0) return "";
  return (res.stdout || res.stderr || "").trim();
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  if (n === 0) return 0;
  return n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
}

function p95(values) {
  const sorted = [...values].sort((a, b) => a - b);
  if (sorted.length === 0) return 0;
  return sorted[Math.ceil(sorted.length * 0.95) - 1];
}

export function parsePeakRssBytes(stderrText, platform = process.platform) {
  if (platform === "darwin") {
    // macOS `/usr/bin/time -l`: single line e.g. "  41975808  maximum resident set size" (bytes)
    const macMatch = stderrText.match(/^[ \t]*(\d+)[ \t]+maximum resident set size[ \t]*$/im);
    return macMatch ? Number(macMatch[1]) : null;
  }
  if (platform === "linux") {
    // GNU `/usr/bin/time -v` (with LC_ALL=C): single line e.g. "	Maximum resident set size (kbytes): 40992"
    const linuxMatch = stderrText.match(/^[ \t]*Maximum resident set size \(kbytes\):[ \t]*(\d+)[ \t]*$/im);
    return linuxMatch ? Number(linuxMatch[1]) * 1024 : null;
  }
  return null;
}

function runWithRss(binary) {
  const timeBin = fs.existsSync("/usr/bin/time") ? "/usr/bin/time" : null;
  const started = process.hrtime.bigint();
  let res;
  if (timeBin && (process.platform === "darwin" || process.platform === "linux")) {
    const flag = process.platform === "darwin" ? "-l" : "-v";
    res = spawnSync(timeBin, [flag, binary], {
      cwd: ROOT,
      encoding: "utf8",
      timeout: 300000,
      maxBuffer: 32 * 1024 * 1024,
      env: { ...process.env, LC_ALL: "C" },
    });
  } else {
    res = spawnSync(binary, [], {
      cwd: ROOT,
      encoding: "utf8",
      timeout: 300000,
      maxBuffer: 32 * 1024 * 1024,
      env: { ...process.env, LC_ALL: "C" },
    });
  }
  const wallMs = Number(process.hrtime.bigint() - started) / 1e6;
  if (res.error || res.status !== 0) {
    throw new Error(`benchmark run failed (rc=${res.status}):\n${res.stderr || res.stdout || res.error}`);
  }
  const jsonStart = res.stdout.indexOf("{");
  if (jsonStart < 0) throw new Error(`benchmark binary emitted no JSON:\n${res.stdout}`);
  const parsed = JSON.parse(res.stdout.slice(jsonStart));
  const peakRssBytes = parsePeakRssBytes(res.stderr || "", process.platform);
  return { parsed, wallMs, peakRssBytes };
}

function stageProject(kovaBin) {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "kova-m0-bench-"));
  const projectDir = path.join(tempDir, "project");
  fs.mkdirSync(projectDir, { recursive: true });
  // Copy repo without .git/caches and stage .keel mirrors if kova 0.4.5 needs them.
  const tarCreate = spawnSync("tar", [
    "-c",
    "--exclude=.git",
    "--exclude=.kova-cache",
    "--exclude=.keel-cache",
    "--exclude=node_modules",
    "--exclude=.m0-reports",
    "-f", "-", ".",
  ], { cwd: ROOT, maxBuffer: 256 * 1024 * 1024 });
  if (tarCreate.status !== 0) throw new Error("failed to archive project for staging");
  const tarExtract = spawnSync("tar", ["-x", "-f", "-", "-C", projectDir], {
    input: tarCreate.stdout,
    maxBuffer: 256 * 1024 * 1024,
  });
  if (tarExtract.status !== 0) throw new Error("failed to extract staged project");

  // Stage .keel compatibility mirrors for Kova 0.4.5 Stage-1 loader.
  const version = readCmd(kovaBin, ["--version"]);
  if (version.includes("0.4.")) {
    const mirror = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) mirror(full);
        else if (entry.isFile() && entry.name.endsWith(".kova") && entry.name !== "mod.kova") {
          const compat = `${full.slice(0, -5)}.keel`;
          if (!fs.existsSync(compat)) fs.copyFileSync(full, compat);
        }
      }
    };
    mirror(projectDir);
  }
  return { tempDir, projectDir, version };
}

function fmtMiB(bytes) {
  if (bytes === null || bytes === undefined) return "n/a";
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
}

function fmtDelta(curr, prev) {
  if (!Number.isFinite(curr) || !Number.isFinite(prev) || prev === 0) return "n/a";
  const pct = ((curr - prev) / prev) * 100;
  const sign = pct > 0 ? "+" : "";
  return `${sign}${pct.toFixed(1)}%`;
}

function renderMarkdown(report, baselineMap) {
  const lines = [
    "# M0-B Benchmark Baseline Report",
    "",
    `- Generated: \`${report.generatedAt}\``,
    `- Commit: \`${report.gitCommit}\``,
    `- Compiler: \`${report.compiler.version}\` (\`${report.build.optFlag}\`)`,
    `- Host: \`${report.environment.platform}\` (${report.environment.arch}), ${report.environment.cpu} (${report.environment.cores} cores), ${report.environment.memoryGiB} GiB RAM`,
    `- Process runs: ${report.runs} (binary built in ${report.build.durationMs} ms, size ${(report.build.binaryBytes / 1024).toFixed(1)} KiB)`,
    `- Process peak RSS (median / max): **${fmtMiB(report.process.peakRssMedianBytes)}** / ${fmtMiB(report.process.peakRssMaxBytes)}`,
    "",
    `| Workload | Iterations/run | Median of run medians (µs) | P95 of run P95s (µs) | ${baselineMap ? "Delta vs Baseline" : "Run Spread (µs)"} |`,
    "| --- | ---: | ---: | ---: | ---: |",
  ];
  for (const b of report.workloads) {
    const base = baselineMap?.get(b.name);
    const tail = baselineMap
      ? fmtDelta(b.median_of_run_medians_us, base?.median_of_run_medians_us ?? base?.median_us)
      : `${b.run_min_median_us}–${b.run_max_median_us}`;
    lines.push(`| \`${b.name}\` | ${b.iterations_per_run} | ${b.median_of_run_medians_us} | ${b.p95_of_run_p95s_us} | ${tail} |`);
  }
  lines.push("");
  lines.push("> Note: `benchmarks/kova_script_bench.kova` summarizes each process run independently; therefore the table explicitly reports `median_of_run_medians_us` and `p95_of_run_p95s_us` across repeated process runs rather than claiming pooled-sample quantiles.");
  lines.push("");
  return `${lines.join("\n")}\n`;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const staged = stageProject(opts.kovaBin);
  try {
    const binary = path.join(staged.tempDir, "kova_script_bench");
    const stagedBench = path.join(staged.projectDir, "benchmarks", "kova_script_bench.kova");
    const buildStarted = process.hrtime.bigint();
    const buildArgs = ["build", opts.optFlag, stagedBench, "-o", binary];
    const build = spawnSync(opts.kovaBin, buildArgs, {
      cwd: staged.projectDir,
      encoding: "utf8",
      timeout: 300000,
      maxBuffer: 32 * 1024 * 1024,
      env: {
        ...process.env,
        KOVA_CACHE_DIR: path.join(staged.tempDir, "cache"),
        KEEL_CACHE_DIR: path.join(staged.tempDir, "cache"),
      },
    });
    const buildDurationMs = Math.round(Number(process.hrtime.bigint() - buildStarted) / 1e6);
    if (build.error || build.status !== 0) {
      throw new Error(`benchmark build failed (${opts.optFlag}):\n${build.stderr || build.stdout || build.error}`);
    }
    const binaryBytes = fs.statSync(binary).size;

    const perWorkload = new Map();
    const wallSamples = [];
    const rssSamples = [];
    for (let runIdx = 0; runIdx < opts.runs; runIdx += 1) {
      const { parsed, wallMs, peakRssBytes } = runWithRss(binary);
      wallSamples.push(wallMs);
      if (peakRssBytes !== null) rssSamples.push(peakRssBytes);
      for (const entry of parsed.benchmarks || []) {
        if (!perWorkload.has(entry.name)) {
          perWorkload.set(entry.name, {
            name: entry.name,
            unit: entry.unit || "us",
            iterations_per_run: entry.iterations,
            medians: [],
            p95s: [],
          });
        }
        const bucket = perWorkload.get(entry.name);
        bucket.medians.push(entry.median_us);
        bucket.p95s.push(entry.p95_us);
      }
    }

    const workloads = [...perWorkload.values()].map((b) => ({
      name: b.name,
      unit: b.unit,
      runs: b.medians.length,
      iterations_per_run: b.iterations_per_run,
      median_of_run_medians_us: Math.round(median(b.medians) * 100) / 100,
      p95_of_run_p95s_us: Math.round(p95(b.p95s) * 100) / 100,
      run_min_median_us: Math.min(...b.medians),
      run_max_median_us: Math.max(...b.medians),
      run_medians_us: b.medians,
      run_p95s_us: b.p95s,
    }));

    const cpu = os.cpus();
    const report = {
      schema: "kova.script.bench_m0.v1",
      generatedAt: new Date().toISOString(),
      gitCommit: readCmd("git", ["rev-parse", "--short", "HEAD"]) || "unknown",
      compiler: { bin: opts.kovaBin, version: staged.version || "unknown" },
      environment: {
        platform: `${os.type()} ${os.release()}`,
        arch: os.arch(),
        cpu: cpu.length > 0 ? cpu[0].model.trim() : "unknown",
        cores: cpu.length,
        memoryGiB: Math.round((os.totalmem() / (1024 ** 3)) * 10) / 10,
      },
      build: {
        source: path.relative(ROOT, BENCH_SOURCE),
        optFlag: opts.optFlag,
        durationMs: buildDurationMs,
        binaryBytes,
      },
      runs: opts.runs,
      process: {
        wallMsMedian: Math.round(median(wallSamples) * 10) / 10,
        wallMsMax: Math.round(Math.max(...wallSamples) * 10) / 10,
        peakRssMedianBytes: rssSamples.length > 0 ? Math.round(median(rssSamples)) : null,
        peakRssMaxBytes: rssSamples.length > 0 ? Math.max(...rssSamples) : null,
        peakRssSamplesBytes: rssSamples,
      },
      workloads,
    };

    let baselineMap = null;
    if (opts.baseline && fs.existsSync(opts.baseline)) {
      const base = JSON.parse(fs.readFileSync(opts.baseline, "utf8"));
      baselineMap = new Map((base.workloads || []).map((w) => [w.name, w]));
    }

    const markdown = renderMarkdown(report, baselineMap);
    if (opts.jsonOut) {
      fs.mkdirSync(path.dirname(opts.jsonOut), { recursive: true });
      fs.writeFileSync(opts.jsonOut, `${JSON.stringify(report, null, 2)}\n`, "utf8");
    }
    if (opts.markdownOut) {
      fs.mkdirSync(path.dirname(opts.markdownOut), { recursive: true });
      fs.writeFileSync(opts.markdownOut, markdown, "utf8");
    }
    process.stdout.write(markdown);
  } finally {
    fs.rmSync(staged.tempDir, { recursive: true, force: true });
  }
}

const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (IS_MAIN) {
  try {
    main();
  } catch (err) {
    console.error(err?.stack || String(err));
    process.exitCode = 1;
  }
}
