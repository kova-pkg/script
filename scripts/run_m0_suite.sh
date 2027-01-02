#!/usr/bin/env bash
# SPDX-License-Identifier: Apache-2.0 OR MIT
# Unified M0 local & CI suite runner targeting Kova 0.5.3+:
#   1. All DWU, v2, v4, fuel, and Test262 runner unit suites (via tests/dwu_manifest.json)
#   2. x.script & x.script.ts acceptance binaries (normal + --sanitize=mem)
#   3. onlyStrict prelude ordering + live Test262 gate (--strict --manifest --min-pass 300)
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
KOVA_BIN="${KOVA_BIN:-${KEEL_BIN:-${KEELC:-kova}}}"
REPORT_DIR="${M0_REPORT_DIR:-$ROOT_DIR/.m0-reports}"
SKIP_KOVA=0
STRICT_KOVA=0

while [[ $# -gt 0 ]]; do
  case "$1" in
    --skip-kova) SKIP_KOVA=1; shift ;;
    --strict-kova) STRICT_KOVA=1; shift ;;
    --kova-bin) KOVA_BIN="$2"; shift 2 ;;
    --report-dir) REPORT_DIR="$2"; shift 2 ;;
    -h|--help)
      echo "usage: ./scripts/run_m0_suite.sh [--kova-bin <path>] [--strict-kova] [--skip-kova] [--report-dir <dir>]"
      exit 0
      ;;
    *)
      echo "error: unknown argument: $1" >&2
      exit 2
      ;;
  esac
done

mkdir -p "$REPORT_DIR"

echo "==> [1/3] Running DWU / v2 / v4 / fuel / runner unit suites"
dwu_args=(--json-out "$REPORT_DIR/dwu_report.json")
if [[ "$SKIP_KOVA" -eq 1 ]]; then
  dwu_args+=(--skip-kova)
else
  dwu_args+=(--kova-bin "$KOVA_BIN")
fi
if [[ "$STRICT_KOVA" -eq 1 ]]; then
  dwu_args+=(--strict-kova)
fi
bash "$ROOT_DIR/scripts/run_dwu_suite.sh" "${dwu_args[@]}"

if [[ "$SKIP_KOVA" -eq 1 ]]; then
  echo "==> [2/3] Acceptance & [3/3] live Test262 skipped (--skip-kova)"
  exit 0
fi

if [[ "$KOVA_BIN" == */* && "$KOVA_BIN" != /* ]]; then
  KOVA_BIN="$PWD/$KOVA_BIN"
fi
if ! command -v "$KOVA_BIN" >/dev/null 2>&1 && [[ ! -x "$KOVA_BIN" ]]; then
  echo "error: kova binary not found (set KOVA_BIN=/path/to/kova or add kova to PATH)" >&2
  exit 1
fi
if [[ "$KOVA_BIN" != */* ]]; then
  KOVA_BIN="$(command -v "$KOVA_BIN")"
fi
export KOVA_BIN
export KEELC="$KOVA_BIN"

cd "$ROOT_DIR"

RUN_FILES=(
  tests/fixtures/x_script_demo.kova
  tests/fixtures/x_script_conformance_test.kova
  tests/fixtures/x_script_security_stress.kova
  tests/suite_053/suite_053_smoke_test.kova
  examples/rule_engine_host/main.kova
)

echo "==> [2/3] Running x.script & x.script.ts acceptance suite (normal + --sanitize=mem)"
for file in "${RUN_FILES[@]}"; do
  "$KOVA_BIN" run "$file"
done
for file in "${RUN_FILES[@]}"; do
  "$KOVA_BIN" run --sanitize=mem "$file"
done

echo "==> Verifying onlyStrict prelude ordering"
strict_first_line="$(
  "$KOVA_BIN" run tools/kova_script_eval.kova -- --print-composed --strict \
    --harness tests/test262/harness/assert.js \
    --harness tests/test262/harness/sta.js \
    tests/test262/cases/core-ts7/flags/only-strict-harness-body-directive.js |
    sed -n '1p'
)"
if [[ "$strict_first_line" != '"use strict";' ]]; then
  echo "error: onlyStrict composed source must start with a strict directive" >&2
  exit 1
fi

echo "==> [3/3] Running strict Test262 conformance suite (>= 300 pass + pinned manifest)"
node scripts/test262_runner.mjs \
  --strict \
  --cases-dir tests/test262/cases \
  --cases-dir tests/test262/cases_m0b \
  --manifest tests/test262/manifest.json \
  --min-pass 300 \
  --json-out "$REPORT_DIR/test262_results.json" \
  --markdown-out "$REPORT_DIR/test262_matrix.md"
