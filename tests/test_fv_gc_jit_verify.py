#!/usr/bin/env python3
"""Track FV-3: Formal Z3 Mode-A Verification Suite for `x.gc` P3b Generational
Nursery GC & `x.script` T1/T2 JIT Arithmetic / Self-Loop Fuel / Tiering Invariants.

Verifies:
  0. Fail-closed `find_kova_bin()` resolution (explicit invalid `KOVA_BIN` raises
     `FileNotFoundError`, zero hardcoded scratch paths).
  1. Real `kova verify --json --emit-facts` on `x/gc/verify_nursery_invariants.kova`
     and `x/script/verify_jit_arith_invariants.kova`:
     - exit code 0, verdict PROVED, trust_mode mode_a
     - 100% Mode-A proved (0 failed, 0 timeout, 0 unknown, 0 unsupported,
       0 infra_error, 0 skipped, 0 trusted premises, 0 builtin.assume, 0 Mode-B)
     - valid `kova.verify.facts.v1` JSON with `mode_a_only: true` and PCO fact counts
  2. 10 Negative Counterexample Tests mutating temp copies to re-introduce real
     SJ0/SJ1/SJ3 R1 bugs (including full transition models `eval_write_barrier` and
     `step_branch_fuel`) and asserting Z3 catches EVERY SINGLE ONE (`returncode != 0`).
  3. Full `bash scripts/test_053_suite.sh` regression check (zero E0891 shared-cache
     regressions).
"""

from __future__ import annotations

import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

REPO_ROOT = Path(__file__).resolve().parents[1]
NURSERY_KERNEL = REPO_ROOT / "x" / "gc" / "verify_nursery_invariants.kova"
JIT_ARITH_KERNEL = REPO_ROOT / "x" / "script" / "verify_jit_arith_invariants.kova"
JIT_GUARDS_KERNEL = REPO_ROOT / "x" / "script" / "verify_jit_guards.kova"
SUITE_053_SCRIPT = REPO_ROOT / "scripts" / "test_053_suite.sh"
EXE_SUFFIX = ".exe" if os.name == "nt" else ""


def find_kova_bin() -> Path:
    env_bin = os.environ.get("KOVA_BIN")
    if env_bin is not None and env_bin != "":
        cand = Path(env_bin)
        if cand.is_file() and os.access(cand, os.X_OK):
            return cand.resolve()
        raise FileNotFoundError(
            f"KOVA_BIN={env_bin!r} is not an executable file (fail-closed, no fallback)"
        )

    candidates: list[Path] = [
        REPO_ROOT / "build" / f"kova{EXE_SUFFIX}",
        REPO_ROOT / "build" / "Release" / f"kova{EXE_SUFFIX}",
        REPO_ROOT / "build" / "Debug" / f"kova{EXE_SUFFIX}",
    ]
    which = shutil.which("kova")
    if which:
        candidates.append(Path(which))
    for cand in candidates:
        if cand.is_file() and os.access(cand, os.X_OK):
            return cand.resolve()
    raise FileNotFoundError(
        f"kova binary not found (set KOVA_BIN or build in {REPO_ROOT / 'build'}; tried {candidates})"
    )


def run_kova_verify(
    kova: Path,
    source: Path,
    facts_path: Path | None = None,
    fn_name: str | None = None,
    timeout_s: int = 120,
) -> tuple[subprocess.CompletedProcess[str], dict]:
    cmd = [str(kova), "verify", "--json"]
    if facts_path is not None:
        cmd.extend(["--emit-facts", str(facts_path.resolve())])
    if fn_name is not None:
        cmd.extend(["--fn", fn_name])
    cmd.append(str(source.resolve()))
    proc = subprocess.run(
        cmd,
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        timeout=timeout_s,
    )
    payload = json.loads(proc.stdout) if proc.stdout.strip().startswith("{") else {}
    return proc, payload


class TestFvGcJitVerify(unittest.TestCase):
    kova: Path

    @classmethod
    def setUpClass(cls) -> None:
        cls.kova = find_kova_bin()
        assert NURSERY_KERNEL.is_file(), f"missing {NURSERY_KERNEL}"
        assert JIT_ARITH_KERNEL.is_file(), f"missing {JIT_ARITH_KERNEL}"
        assert JIT_GUARDS_KERNEL.is_file(), f"missing {JIT_GUARDS_KERNEL}"

    def test_00_find_kova_bin_fail_closed(self) -> None:
        prev = os.environ.get("KOVA_BIN")
        try:
            os.environ["KOVA_BIN"] = "/nonexistent/kova"
            with self.assertRaises(FileNotFoundError):
                find_kova_bin()
        finally:
            if prev is None:
                os.environ.pop("KOVA_BIN", None)
            else:
                os.environ["KOVA_BIN"] = prev

    def _assert_mode_a_proved(self, label: str, kernel_path: Path) -> None:
        with tempfile.TemporaryDirectory(prefix="fv3_verify_") as td:
            facts_path = Path(td).resolve() / f"{label}.facts.json"
            proc, report = run_kova_verify(self.kova, kernel_path, facts_path=facts_path)
            self.assertEqual(
                proc.returncode,
                0,
                f"{label} verify exited {proc.returncode}: verdict={report.get('verdict')} "
                f"error={report.get('error')} stderr={proc.stderr}",
            )
            self.assertEqual(report.get("verdict"), "PROVED", report.get("summary"))
            self.assertEqual(report.get("status"), "proved", report.get("summary"))
            self.assertEqual(report.get("trust_mode"), "mode_a", report.get("summary"))

            summary = report["summary"]
            formal = report["evidence"]["formal_proof"]
            self.assertGreater(summary["goals_total"], 0)
            self.assertEqual(summary["goals_proved"], summary["goals_total"])
            self.assertEqual(summary["goals_failed"], 0)
            self.assertEqual(summary["goals_timeout"], 0)
            self.assertEqual(summary["goals_unknown"], 0)
            self.assertEqual(summary["goals_unsupported"], 0)
            self.assertEqual(summary["goals_infra_error"], 0)
            self.assertEqual(summary["skipped_targets"], 0)
            self.assertEqual(summary["trusted_premise_count"], 0)
            self.assertEqual(summary["builtin_assume_count"], 0)
            self.assertEqual(formal["mode_b_targets"], 0)

            self.assertTrue(facts_path.is_file(), f"missing emitted facts: {facts_path}")
            facts = json.loads(facts_path.read_text(encoding="utf-8"))
            self.assertEqual(facts.get("schema"), "kova.verify.facts.v1")
            self.assertTrue(facts.get("mode_a_only"))
            pco_fns = len(facts.get("functions", []))
            pco_facts = sum(len(fn.get("facts", [])) for fn in facts.get("functions", []))
            self.assertGreaterEqual(pco_facts, 1, f"expected >=1 Mode-A PCO fact for {label}")

            elapsed_ms = report.get("solver_telemetry", {}).get("elapsed_ms", 0)
            print(
                f"[FV-3 PROVED] {kernel_path.relative_to(REPO_ROOT)}: "
                f"goals={summary['goals_proved']}/{summary['goals_total']} "
                f"(0 failed, 0 timeout, 0 Mode-B), "
                f"pco_fns={pco_fns}, pco_facts={pco_facts}, elapsed={elapsed_ms}ms",
                flush=True,
            )

    def test_01_nursery_invariants_mode_a_proved(self) -> None:
        self._assert_mode_a_proved("nursery_invariants", NURSERY_KERNEL)

    def test_02_jit_arith_invariants_mode_a_proved(self) -> None:
        self._assert_mode_a_proved("jit_arith_invariants", JIT_ARITH_KERNEL)

    def _assert_z3_catches_mutation(
        self,
        bug_name: str,
        src_path: Path,
        fn_name: str,
        old_snippet: str,
        new_snippet: str,
    ) -> None:
        original = src_path.read_text(encoding="utf-8")
        self.assertIn(
            old_snippet,
            original,
            f"[{bug_name}] target snippet not found in {src_path}: {old_snippet!r}",
        )
        mutated = original.replace(old_snippet, new_snippet, 1)
        self.assertNotEqual(original, mutated)

        with tempfile.TemporaryDirectory(prefix="fv3_neg_") as td:
            mut_path = Path(td).resolve() / f"mut_{src_path.name}"
            mut_path.write_text(mutated, encoding="utf-8")
            proc, report = run_kova_verify(self.kova, mut_path, fn_name=fn_name)
            self.assertNotEqual(
                proc.returncode,
                0,
                f"[{bug_name}] Z3 FAILED TO CATCH injected bug in {fn_name}!",
            )
            summary = report.get("summary", {})
            self.assertEqual(
                report.get("verdict"),
                "FAILED",
                f"[{bug_name}] expected verdict=FAILED (counterexample), got {report.get('verdict')} "
                f"(error={report.get('error')})",
            )
            self.assertGreaterEqual(
                summary.get("goals_failed", 0),
                1,
                f"[{bug_name}] expected >=1 failed goal counterexample, got {summary}",
            )
            failed_goals = [
                r["goal"] for r in report.get("results", []) if r.get("status") == "failed"
            ]
            print(
                f"[FV-3 CAUGHT BUG] {bug_name} ({fn_name}): "
                f"rc={proc.returncode}, verdict={report.get('verdict')}, "
                f"failed_goals={failed_goals}",
                flush=True,
            )

    def test_03_negative_bug_catches_gc_and_jit(self) -> None:
        # 1. SJ3: Full write-barrier state transition drops Old -> Young recording!
        self._assert_z3_catches_mutation(
            "SJ3_eval_write_barrier_drop",
            NURSERY_KERNEL,
            "eval_write_barrier",
            "    let next_st = parent_st | SLOT_REMEMBERED\n"
            "    return BarrierOutcome {\n"
            "        code: BARRIER_RECORDED,\n"
            "        next_parent_st: next_st,\n"
            "        next_remset_len: remset_len + 1,\n"
            "        parent_remembered: true,\n"
            "        overflow_forces_major: overflowed,\n"
            "    }",
            "    return BarrierOutcome {\n"
            "        code: BARRIER_NOOP,\n"
            "        next_parent_st: parent_st,\n"
            "        next_remset_len: remset_len,\n"
            "        parent_remembered: false,\n"
            "        overflow_forces_major: overflowed,\n"
            "    }",
        )

        # 2. SJ3 P0-1: Forgetting Young(age 1) -> Young(age 0) RemSet insert on promotion!
        self._assert_z3_catches_mutation(
            "SJ3_P0_1_promotion_missing_remset",
            NURSERY_KERNEL,
            "promotion_inserts_remset",
            "    let needs_remset = parent_promotes && child_stays",
            "    let needs_remset = false",
        )

        # 3. SJ3 P0-3: Dropping WeakMap (young_key, primitive_val) RemSet retention!
        self._assert_z3_catches_mutation(
            "SJ3_P0_3_weakmap_young_key_prim_val",
            NURSERY_KERNEL,
            "retain_weakmap_remset",
            "    let needs_retain = key_stays_young || val_stays_young",
            "    let needs_retain = (key_stays_young && val_is_object) || val_stays_young",
        )

        # 4. SJ3 P0-5: Pipelined next_trace() forgets to latch remset_keep_all!
        self._assert_z3_catches_mutation(
            "SJ3_P0_5_pipelined_next_trace_drop",
            NURSERY_KERNEL,
            "next_trace_remset_owner",
            "    let next_keep_all = remset_keep_all || overlap",
            "    let next_keep_all = remset_keep_all",
        )

        # 5. SJ3 P1-1: Re-enabling minor GC (false -> true) forgets to latch overflow!
        self._assert_z3_catches_mutation(
            "SJ3_P1_1_mode_toggle_missing_latch",
            NURSERY_KERNEL,
            "toggle_minor_gc_mode",
            "    let latch = prev_overflowed || (!was_enabled && new_enabled && (major_runs > 0 || promoted_objects > 0))",
            "    let latch = prev_overflowed",
        )

        # 6. SJ0/SJ1: mul_i32_needs_deopt forgets 0 * -1 (-0.0) deopt guard!
        self._assert_z3_catches_mutation(
            "SJ1_mul_i32_missing_neg_zero_guard",
            JIT_ARITH_KERNEL,
            "mul_i32_needs_deopt",
            "    if prod == 0 && (a ^ b) < 0 {\n        return true\n    }",
            "    if false {\n        return true\n    }",
        )

        # 7. SJ0 P0-3: qop_i32_operand_safe allows unsigned 32-bit (-1 >>> 0 = 4294967295)!
        self._assert_z3_catches_mutation(
            "SJ0_P0_3_u32_mul_operand_overflow",
            JIT_ARITH_KERNEL,
            "qop_i32_operand_safe",
            "    return fits_i32(a) && fits_i32(b)",
            "    return a >= -2147483648 && a <= 4294967295 && b >= -2147483648 && b <= 4294967295",
        )

        # 8. SJ1 P0-2: Full branch fuel step bypasses self-loop (`target_pc < cur_pc`)!
        self._assert_z3_catches_mutation(
            "SJ1_P0_2_step_branch_self_loop_bypass",
            JIT_ARITH_KERNEL,
            "step_branch_fuel",
            "    if !backedge_charges_fuel(target_pc, cur_pc) {",
            "    if !(target_pc < cur_pc) {",
        )

        # 9. SJ1 P1-1: has_compile_budget re-introduces `used + needed <= max_budget` i64 overflow!
        self._assert_z3_catches_mutation(
            "SJ1_P1_1_compile_budget_add_overflow",
            JIT_ARITH_KERNEL,
            "has_compile_budget",
            "    return needed <= max_budget - used",
            "    return used + needed <= max_budget",
        )

        # 10. SJ1 P1-1: compute_admit_n_verified falsely admits delta == 0 (div-by-zero / false admit)!
        self._assert_z3_catches_mutation(
            "SJ1_P1_1_admit_zero_delta_false_admit",
            JIT_ARITH_KERNEL,
            "compute_admit_n_verified",
            "    if delta_ns <= 0 || safety_factor <= 0 {",
            "    if delta_ns < 0 || safety_factor <= 0 {",
        )

        # 11. S54-P1 (Astra #9 GUARD_IMPLIED): forgetting to bump heap_epoch on OPK_REENTRANT_CALL!
        self._assert_z3_catches_mutation(
            "S54_P1_missing_reentrant_heap_epoch_bump",
            JIT_GUARDS_KERNEL,
            "step_heap_epoch",
            "    if op_kind == OPK_PROP_STORE || op_kind == OPK_REENTRANT_CALL ||",
            "    if op_kind == OPK_PROP_STORE ||",
        )

        # 12. S54-P1 (Astra #9 GUARD_IMPLIED): allowing shape guard elimination across different heap_epochs!
        self._assert_z3_catches_mutation(
            "S54_P1_cross_epoch_shape_guard_elim",
            JIT_GUARDS_KERNEL,
            "can_elim_shape_guard",
            "    return dom_epoch == cur_epoch",
            "    return dom_epoch <= cur_epoch",
        )

        # 13. S54-P0-6: forgetting to bump heap_epoch on OPK_UNGUARDED_LOAD (getter/Proxy reentrancy)!
        self._assert_z3_catches_mutation(
            "S54_P0_6_missing_unguarded_load_epoch_bump",
            JIT_GUARDS_KERNEL,
            "step_heap_epoch",
            "       op_kind == OPK_UNKNOWN_CALL || op_kind == OPK_UNGUARDED_LOAD ||",
            "       op_kind == OPK_UNKNOWN_CALL ||",
        )

    def test_02b_verify_jit_guards_mode_a(self) -> None:
        self._assert_mode_a_proved("jit_guards", JIT_GUARDS_KERNEL)

    def test_04_suite_053_zero_regressions(self) -> None:
        env = dict(os.environ)
        env["KOVA_BIN"] = str(self.kova)
        proc = subprocess.run(
            ["bash", str(SUITE_053_SCRIPT)],
            cwd=str(REPO_ROOT),
            env=env,
            capture_output=True,
            text=True,
            timeout=240,
        )
        self.assertEqual(
            proc.returncode,
            0,
            f"scripts/test_053_suite.sh failed (rc={proc.returncode}):\n"
            f"STDOUT:\n{proc.stdout}\nSTDERR:\n{proc.stderr}",
        )
        self.assertNotIn("error[E0891]", proc.stdout + proc.stderr)
        print("[FV-3 SUITE-053] scripts/test_053_suite.sh PASSED (0 E0891 regressions)", flush=True)


if __name__ == "__main__":
    unittest.main(verbosity=2)
