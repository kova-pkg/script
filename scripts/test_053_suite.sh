#!/usr/bin/env bash
# SPDX-License-Identifier: Apache-2.0 OR MIT
# Kova 0.5.3 Suite Migration & Cross-Package Integration Verification Runner.
#
# Runs:
#   1. Standalone 0.5.3 smoke test (`tests/suite_053/suite_053_smoke_test.kova`, normal + --sanitize=mem)
#   2. Multi-entrypoint shared-cache coherence check (zero E0891 regressions across M1 + fuel + fixtures)
#   3. Optional live cross-package integration (`x.script` + `x.gc` + `x.isa` L1/L2/L3 + `kova_sandbox`)
#      when KOVA_SUITE_PACKAGES_DIR (or KOVA_ISA_DIR + KOVA_SANDBOX_DIR) is provided.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
KOVA_BIN="${KOVA_BIN:-${KEEL_BIN:-${KEELC:-kova}}}"

if [[ "$KOVA_BIN" == */* && "$KOVA_BIN" != /* && "$KOVA_BIN" != [A-Za-z]:/* ]]; then
  KOVA_BIN="$PWD/$KOVA_BIN"
fi
if ! command -v "$KOVA_BIN" >/dev/null 2>&1 && [[ ! -x "$KOVA_BIN" ]]; then
  echo "error: kova binary not found (set KOVA_BIN=/path/to/kova)" >&2
  exit 1
fi
if [[ "$KOVA_BIN" != */* ]]; then
  KOVA_BIN="$(command -v "$KOVA_BIN")"
fi

SCRATCH="$(mktemp -d "${TMPDIR:-/tmp}/kova-script-053-suite.XXXXXX")"
trap 'rm -rf -- "$SCRATCH"' EXIT

SHARED_CACHE="$SCRATCH/shared-cache"
mkdir -p "$SHARED_CACHE"

cd "$ROOT_DIR"

echo "==> [1/3] Running standalone 0.5.3 smoke test (normal + --sanitize=mem)"
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" check tests/suite_053/suite_053_smoke_test.kova
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" run tests/suite_053/suite_053_smoke_test.kova
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" run --sanitize=mem tests/suite_053/suite_053_smoke_test.kova

echo "==> [2/3] Verifying shared-cache coherence across sequential entrypoints (E0891 guard)"
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" test tests/fuel/budget.kova
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" test tests/fuel/frame.kova
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" test tests/fuel/interrupt.kova
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" run tests/m1/a/scheduler_test.kova
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" run tests/m1/b/gc_integration_test.kova
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" run tests/m1/c/kbc1_test.kova
KOVA_CACHE_DIR="$SHARED_CACHE" "$KOVA_BIN" run tests/m1/integration/m1_integration_test.kova

CROSS_REQUESTED=0
ISA_DIR="${KOVA_ISA_DIR:-}"
SANDBOX_DIR="${KOVA_SANDBOX_DIR:-}"
if [[ -n "${KOVA_SUITE_PACKAGES_DIR:-}" || -n "$ISA_DIR" || -n "$SANDBOX_DIR" ]]; then
  CROSS_REQUESTED=1
fi
if [[ -n "${KOVA_SUITE_PACKAGES_DIR:-}" ]]; then
  [[ -z "$ISA_DIR" ]] && ISA_DIR="$KOVA_SUITE_PACKAGES_DIR/kova_isa"
  [[ -z "$SANDBOX_DIR" ]] && SANDBOX_DIR="$KOVA_SUITE_PACKAGES_DIR/kova_sandbox"
fi

if [[ "$CROSS_REQUESTED" -eq 1 ]]; then
  if [[ -z "$ISA_DIR" || ! -d "$ISA_DIR/x/isa" ]]; then
    echo "error: cross-package suite requested, but kova_isa directory missing or lacks x/isa: '${ISA_DIR}'" >&2
    exit 1
  fi
  if [[ -z "$SANDBOX_DIR" || ! -f "$SANDBOX_DIR/policy.kova" ]]; then
    echo "error: cross-package suite requested, but kova_sandbox directory missing or lacks policy.kova: '${SANDBOX_DIR}'" >&2
    exit 1
  fi
  echo "==> [3/3] Running cross-package 0.5.3 suite smoke (x.script + x.gc + x.isa L1/L2/L3 + kova_sandbox)"
  CROSS_DIR="$SCRATCH/cross_suite"
  mkdir -p "$CROSS_DIR/x" "$CROSS_DIR/kova_sandbox"

  cp -R "$ROOT_DIR/x/gc" "$CROSS_DIR/x/gc"
  cp -R "$ROOT_DIR/x/script" "$CROSS_DIR/x/script"
  cp -R "$ISA_DIR/x/isa" "$CROSS_DIR/x/isa"
  cp "$SANDBOX_DIR"/policy.kova \
     "$SANDBOX_DIR"/probe.kova \
     "$SANDBOX_DIR"/platform.kova \
     "$SANDBOX_DIR"/channel.kova \
     "$SANDBOX_DIR"/watchdog.kova \
     "$CROSS_DIR/kova_sandbox/"
  cp "$ROOT_DIR/tests/suite_053/cross_pkg_smoke_test.kova" "$CROSS_DIR/main.kova"
  cat > "$CROSS_DIR/mod.kova" <<'EOF'
pub const mod_info = Mod {
    name: "kova_script_053_cross",
    version: "0.2.0",
    paths: ["main.kova", "x", "kova_sandbox", "mod.kova"],
    capabilities: [],
}
EOF

  (
    cd "$CROSS_DIR"
    KOVA_CACHE_DIR="$SCRATCH/cross-cache" "$KOVA_BIN" check main.kova
    KOVA_CACHE_DIR="$SCRATCH/cross-cache" "$KOVA_BIN" run main.kova
  )
else
  echo "==> [3/3] Cross-package kova_isa + kova_sandbox smoke skipped (set KOVA_SUITE_PACKAGES_DIR to enable)"
fi

echo "==> Kova 0.5.3 suite verification complete"
