# KBC1 v1.0 Fixtures & Malformed Corpus (`Script-M1-C`)

Authoritative golden KBC1 v1.0 binary fixtures are preserved in `tests/dwu/018/fixtures/`:
- `golden_basic.kbc` — canonical 5-section KBC1 v1.0 binary (little-endian, 8-byte aligned, zero padding, exact EOF).
- `golden_basic.hex` — lowercase hex mirror of `golden_basic.kbc`.

## Corpus Coverage (`tests/m1/c/kbc1_test.kova`)

1. **SHA-256 FIPS 180-4 vectors**: empty string and `"abc"`.
2. **IEEE-754 binary64 bit preservation**: `-0.0`, `+0.0`, `+Inf`, `-Inf`, canonical NaN (`0x7ff8000000000000`).
3. **Differential source vs KBC1 execution parity**: arithmetic/locals, control flow, `while` loop, array/object elem ops, `try`/`catch`/`finally`, float math, string concatenation.
4. **Multi-function v1.0 wire round-trip**: `main` + `helper` with `OP_BINARY`/`OP_RETURN`.
5. **Deterministic `encode_kbc1` rejections for v1.1-deferred features**: closures, globals, RegExp, generators, async/await, ESM exports.
6. **Malformed corpus (fail-closed, zero panics, zero `Realm` mutation)**:
   - bad magic, bad major/minor version, non-zero header flags, wrong section count
   - misaligned section offset, overlapping sections, non-zero padding byte
   - trailing garbage, truncated header, truncated payload
   - non-canonical quiet NaN, signaling NaN
   - input `LIMITS` exceeding host `DecodeLimits`, oversized constant count pre-allocation bomb
   - embedded NUL byte, invalid UTF-8
   - out-of-bounds register, constant, `OP_CALL` / `OP_CALL_METHOD` register range, jump target, forward `OP_LOOP_BACKEDGE`
   - unbalanced `OP_POP_TRY` / `OP_END_FINALLY`, fallthrough off EOF
   - reserved gap opcode `66`, unknown opcode `250`
   - v1.1-deferred opcodes (`OP_NEW_REGEXP`, `OP_YIELD`, `OP_AWAIT`, `OP_IMPORT_GET`, `OP_GET_GLOBAL`, `OP_GET_PROP_IC`, `OP_CLOSURE`, `OP_PUSH_DISPOSE`)
   - non-zero instruction `flags`, non-zero `WireFunction.flags`
