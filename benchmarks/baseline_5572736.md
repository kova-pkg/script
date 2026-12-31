# M0-B Benchmark Baseline Report (Pre-Port Kova 0.4.5)

- Generated: `2026-12-31T01:59:54.847Z`
- Commit: `5572736`
- Compiler: `kova 0.4.5 (stage1 self-hosted)` (`--release`)
- Host: `Darwin 27.0.0` (arm64), Apple M2 Max (12 cores), 64 GiB RAM
- Process runs: 3 (binary built in 27213 ms, size 2723.0 KiB)
- Process peak RSS (median / max): **40.03 MiB** / 40.05 MiB

| Workload | Iterations/run | Median of run medians (µs) | P95 of run P95s (µs) | Run Spread (µs) |
| --- | ---: | ---: | ---: | ---: |
| `sandbox_cold_eval` | 50 | 154 | 402 | 154–182 |
| `arith_loop` | 20 | 6020 | 12381 | 5525–6860 |
| `shape_ic_props` | 20 | 7104 | 15159 | 7084–8860 |
| `json_transform` | 10 | 4563 | 10173 | 4450–5536 |
| `redos_linear` | 3 | 31 | 354 | 29–256 |
| `ts_type_strip_eval` | 10 | 79 | 392 | 78–185 |

> Note: `benchmarks/kova_script_bench.kova` summarizes each process run independently; therefore the table explicitly reports `median_of_run_medians_us` and `p95_of_run_p95s_us` across repeated process runs rather than claiming pooled-sample quantiles.
