#!/usr/bin/env bash
# SPDX-License-Identifier: Apache-2.0 OR MIT
# Repeatable --release benchmark harness (median, P95, peak RSS) for kova-pkg/script.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"
exec node benchmarks/bench_m0.mjs "$@"
