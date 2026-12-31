# M1-0 Contract Lock Manifest

Branch: `feat/script-m1` (branched from approved M0 `39135ca`).
Status: Contract Lock checkpoint for concurrent `M1-A`, `M1-B`, and `M1-C` execution.

---

## 1. Exhaustive `EXOTIC_*` and `Realm` Side-Table Inventory

Reconciles all 16 `EXOTIC_*` constants in `x/script/heap.kova` (`0..15`) against every side-table `Vec` on `Realm`.

**Resolution of the 13 vs 14 discrepancy:**
- There are **16** `EXOTIC_*` constants total (`0..15`).
- **3** (`EXOTIC_ORDINARY`, `EXOTIC_ARRAY`, `EXOTIC_GLOBAL`) use inline storage on `HeapObject` (no side-table `Vec` indexed by `exotic_idx`).
- **13** (`EXOTIC_CLOSURE` .. `EXOTIC_MODULE_NAMESPACE`) are backed by side-table `Vec`s on `Realm`:
  - **12** GC-reclaimable exotic side-table `Vec`s (`closures`, `native_fns`, `promises`, `suspended`, `maps`, `buffers`, `views`, `iterators`, `errors`, `regexps`, `proxies`, `raw_jsons`).
  - **1** realm-lifetime module table (`modules` for `EXOTIC_MODULE_NAMESPACE`).
- **1** additional side-table `Vec` has **no** `EXOTIC_*` code because it holds independently shared mutable cells: `upvalues: Vec[UpvalueCell]`.
- Total side-table `Vec`s on `Realm` = **14** (12 reclaimable exotic + 1 module table + 1 independent upvalue cell table).

| `EXOTIC_*` Constant | ID | `Realm` Backing Storage | GC Trace Edges | Needs Free-List + Payload Release |
|---|---:|---|---|---|
| `EXOTIC_ORDINARY` | 0 | Inline on `HeapObject` (`slots`, `accessors`, `elements`, `private_keys`, `private_vals`) | `shape.proto`, `slots[*]`, `accessors[*].{getter,setter}`, `elements[*]`, `private_vals[*]` | Covered by `HeapObject` `free_objects`; payload `Vec`s cleared on sweep |
| `EXOTIC_ARRAY` | 1 | Inline on `HeapObject` (`elements` + `slots` for `length`/own props) | Same as `EXOTIC_ORDINARY` | Covered by `HeapObject` `free_objects`; payload `Vec`s cleared on sweep |
| `EXOTIC_CLOSURE` | 2 | `closures: Vec[ClosureCell]` | `bound_this` (if `has_bound_this`), `home_obj`, `super_ctor`, `upvals[*]` (if closed -> `uv.closed`), `bound_args[*]` | **Yes** (`free_closures` + clear `upvals`, `bound_args`) |
| `EXOTIC_NATIVE_FN` | 3 | `native_fns: Vec[NativeFnCell]` | `bound_recv` (if `has_bound_recv`), `aux_val` | **Yes** (`free_native_fns` + reset `bound_recv`, `aux_val`) |
| `EXOTIC_SUSPENDED` | 4 | `suspended: Vec[SuspendedCell]` | `this_val`, `async_promise_obj`, `regs[*]`, `upvals[*]` (if closed -> `uv.closed`), `dispose_work.{error.thrown, after}`, `try_stack[*].pending`, `dispose_stack[*].{resource, method}` | **Yes** (`free_suspended` + clear `regs`, `upvals`, `try_stack`, `dispose_stack`, reset `dispose_work`) |
| `EXOTIC_PROMISE` | 5 | `promises: Vec[PromiseCell]` | `result`, `reactions[*].{on_fulfilled, on_rejected, child_promise, resume_susp_obj}` | **Yes** (`free_promises` + clear `reactions`) |
| `EXOTIC_MAP` | 6 | `maps: Vec[OrderedMapCell]` | Strong: `entries[*].{key, val}` where `alive`; Weak: ephemeron fixpoint (mark `val` if `key` marked; symbols always live), prune dead weak entries before sweep | **Yes** (`free_maps` + clear `entries`) |
| `EXOTIC_ARRAY_BUFFER` | 7 | `buffers: Vec[ArrayBufferCell]` | None (raw bytes only) | **Yes** (`free_buffers` + clear/release `bytes`) |
| `EXOTIC_TYPED_ARRAY` | 8 | `views: Vec[TypedViewCell]` | `buffer_obj` | **Yes** (`free_views` + reset `buffer_obj`) |
| `EXOTIC_ITERATOR` | 9 | `iterators: Vec[IteratorCell]` | `target`, `fn_val`, `inner_iter`, `sources[*]`; calls `finish_collection_iter` on sweep | **Yes** (`free_iterators` + clear `sources`) |
| `EXOTIC_ERROR` | 10 | `errors: Vec[ErrorCell]` | `cause` (if `has_cause`), `primary_err` & `suppressed_err` (if `is_suppressed`) | **Yes** (`free_errors` + clear `error_name`, `message`, reset value fields) |
| `EXOTIC_REGEXP` | 11 | `regexps: Vec[RegExpCell]` | None (strings only) | **Yes** (`free_regexps` + clear `pattern`, `flags`) |
| `EXOTIC_PROXY` | 12 | `proxies: Vec[ProxyCell]` | `target`, `handler` | **Yes** (`free_proxies` + reset `target`, `handler`) |
| `EXOTIC_RAW_JSON` | 13 | `raw_jsons: Vec[String]` | None (raw JSON string only) | **Yes** (`free_raw_jsons` + reset string slot to `""`) |
| `EXOTIC_MODULE_NAMESPACE` | 14 | `modules: Vec[LoadedModule]` | Rooted from `Realm.modules`: `exports_obj`, `evaluation_promise`, `failure.thrown`, `bindings.values()` | **No** (realm-lifetime module registry; exports object stays rooted) |
| `EXOTIC_GLOBAL` | 15 | Inline on `HeapObject` (separate `globals` root `HashMap` on `Realm`) | Inline `HeapObject` fields; rooted via `CNT_GLOBAL_OBJ` | Inline on `HeapObject` (rooted for realm lifetime) |

### Additional Non-`EXOTIC_*` `Realm` Tables

| Field on `Realm` | Kind | GC Trace / Lifetime | Needs Free-List + Release |
|---|---|---|---|
| `upvalues: Vec[UpvalueCell]` | Shared mutable capture cells | Independently referenced by closures, active frames, suspended cells; closed `uv.closed` traced | **Yes** (`free_upvalues` + independent `SlotMeta` mark/alive tracking; reclaim only when unreachable from all owners) |
| `objects: Vec[HeapObject]` | Primary object table | Traced via iterative mark worklist | Already has `free_objects`; payload `Vec`s cleared on sweep |
| `free_objects: Vec[u32]` | Object free-list | Non-reference indices (not traced) | Reused by `alloc_object_with_proto` |
| `counters: Vec[i64]` | Realm counters & root object IDs | Root IDs `CNT_PROTO_OBJECT..CNT_ROOT_OBJ_END` traced directly | Realm-lifetime fixed table |
| `ics: Vec[InlineCache]` | Inline cache slots | Module-lifetime | No (fixed per installed module; reset on shape invalidation if needed) |
| `microtasks: Vec[MicrotaskJob]` | FIFO job queue | Rooted from `CNT_MICROTASK_HEAD..len()` | Queue clears on drain |
| `host_fns: Vec[HostFnEntry]` | Host callbacks | Realm-lifetime | No |
| `externals: TaggedSlotMap` | Host external handles | Generational handle map | Manual via `release_external` |
| `external_handles: Vec[Handle[ExternalResourceTag]]` | Index-to-handle map for `externals` | Non-reference handle metadata (cleared on `release_external`) | Cleared on release |
| `pinned_roots: Vec[ScriptValue]` | Native root stack | Rooted directly | Popped by `root_scope_end` |
| `active_frames: Vec[ActiveFrameRoots]` | Legacy M0 active frame roots | Rooted directly | Popped on frame exit (replaced by `exec_state` in M1-A) |
| `exec_state: ExecutionState` | M1-A GC-visible execution state owner | `reg_stack`, `native_roots`, `frames[*].{continuation.receiver, pending.value, susp_obj}`, `handlers[*].saved_completion.value` (when `has_saved_completion`), `disposals[*].{resource, method}`, `open_upvals[*]` (closed `uv.closed` and open `reg_stack[abs_reg]`) traced directly in `collect_gc_inner` | Managed by M1-A scheduler |

---

## 2. Frozen KBC1 v1.0 Schema (`src/bytecode/wire_format/` & `src/bytecode/verifier/`)

All integers are little-endian fixed-width.

### Envelope
- **Header (32 bytes)**:
  - `0..4`: Magic `KBC1` (`4b 42 43 31`)
  - `4..6`: `u16` major version (`1`)
  - `6..8`: `u16` minor version (`0`)
  - `8..12`: `u32` flags (must be `0`)
  - `12..14`: `u16` section count (`5`)
  - `14..16`: `u16` directory entry size (`24`)
  - `16..20`: `u32` total file size
  - `20..24`: `u32` directory offset (`32`)
  - `24..28`: `u32` payload offset (`152`)
  - `28..32`: `u32` reserved (must be `0`)
- **Directory (5 × 24 = 120 bytes)**:
  - Strictly ascending section kinds: `1=SOURCE`, `2=LIMITS`, `3=CONSTANTS`, `4=FUNCTIONS`, `5=CODE`.
  - `u16 kind, u16 flags (0), u32 offset, u32 size, u32 reserved (0), u64 reserved (0)`.
  - 8-byte aligned offsets, zero padding only, exact EOF.

### Section Schemas
1. **`SOURCE`**: `u32 uri_len`, printable ASCII URI (<= 4096B), `32B` raw SHA-256 digest, `u64 source_length`.
2. **`LIMITS` (32 bytes)**: `u32 max_stack`, `u32 max_locals`, `u32 max_constants`, `u32 max_instructions`, `u32 max_recursion`, `u32 reserved (0)`, `u64 max_memory_bytes`. Host `DecodeLimits`/`VerifyLimits` always dominate.
3. **`CONSTANTS`**: `u32 count`, tagged entries:
   - `0`: undefined (0B payload)
   - `1`: null (0B payload)
   - `2`: false (0B payload)
   - `3`: true (0B payload)
   - `4`: `i64` integer (8B)
   - `5`: canonical IEEE-754 binary64 bits (8B; canonical NaN = `0x7ff8000000000000`, non-canonical NaNs rejected; signed zero & infinities preserved)
   - `6`: `u32 byte_len` + UTF-8 bytes (no embedded U+0000, <= 4 MiB)
4. **`FUNCTIONS`**: `u32 count`, each record:
   - `u32 name_len` + UTF-8 function name (1..4096B, no control bytes/NUL)
   - `u16 flags` (**must be `0` in v1.0**)
   - `u16 reserved` (must be `0`)
   - `u32 param_count` (<= `local_count`)
   - `u32 local_count`
   - `u32 max_stack`
   - `u32 code_offset` (instruction-aligned relative to `CODE` payload)
   - `u32 instruction_count` (functions cover `CODE` completely with no gaps/overlaps)
5. **`CODE`**: Contiguous 16-byte instructions: `u8 opcode, u8 flags, u16 a, u16 b, u16 c, i64 imm`.

### KBC1 v1.0 vs v1.1 Feature Matrix

| Capability | KBC1 v1.0 Status | Notes |
|---|---|---|
| `SOURCE`, `LIMITS`, `CONSTANTS`, `FUNCTIONS`, `CODE` | **Supported (v1.0)** | Required five-section format |
| Primitives & portable UTF-8 strings | **Supported (v1.0)** | No runtime `AtomId`/object ID/shape ID/pointer |
| Ordinary functions, calls, locals, branches, loops, return, throw | **Supported (v1.0)** | `WireFunction.flags` must be `0` |
| Binary/unary ops, basic array/object/element ops (`OP_DEFINE_PROP`, `OP_DEFINE_ACCESSOR`, `OP_COPY_DATA_PROPS`) | **Supported (v1.0)** | Register operands + immediate flags/subops; no atoms required |
| Balanced sync `try` / `catch` / `finally` (`OP_PUSH_TRY`/`OP_POP_TRY`/`OP_END_FINALLY`/`OP_JUMP_UNWIND`) | **Supported (v1.0)** | Verified in-stream (no separate handler side-table in v1.0) |
| Atom table / portable property-name table (`OP_GET_PROP_IC`, `OP_GET_GLOBAL`, `OP_NEW_REGEXP`, etc.) | **Deferred (v1.1)** | Absent from v1.0; rejected as `missing_reference_table` (`OP_NEW_REGEXP` encodes pattern/flags atom IDs in `B`/`C`) |
| Upvalue descriptors & closure metadata (`upvals`, `is_arrow`, `is_constructor`, `is_derived_ctor`, `uses_arguments`) | **Deferred (v1.1)** | Absent from v1.0 `WireFunction` record |
| Inline-cache slot metadata (`ic_count`, `total_ic_slots`) | **Deferred (v1.1)** | Absent from v1.0 |
| Generators & async (`OP_YIELD`, `OP_AWAIT`, `OP_GET_ASYNC_ITER`) | **Deferred (v1.1)** | `WireFunction.flags` has no async/generator bits in v1.0 |
| `using` / `await using` disposal (`OP_PUSH_DISPOSE`, `OP_RUN_DISPOSE`, `OP_PUSH_ITER_CLOSE`) | **Deferred (v1.1)** | Deferred to v1.1 |
| ESM linking (`imports`, `exports`, `OP_IMPORT_GET`) | **Deferred (v1.1)** | Absent from v1.0 |

**Note for M1-C:** `x/script/opcode.kova` is now the sole canonical opcode authority (`opcode_desc(op)` defines `kbc_v1_0` eligibility). Reserved gap opcode `66` returns `None`. `src/bytecode/verifier/verifier.kova` currently mirrors opcodes `0..75` and `tests/dwu/118/verifier_test.kova:311` still treats `67` (`OP_IMPORT_GET`) as `reserved_opcode`; M1-C must reconcile the verifier against `x/script/opcode.kova`.

---

## 3. Strictly Pairwise-Disjoint `write_set` Manifest for Parallel DWUs

Each bullet lists an exact file path or an exclusive new-file namespace. No path or namespace appears in more than one DWU.

### `M1-A` — Iterative Scheduler, Calling Convention, Unwinding & Native Bridge
- `x/script/exec_contract.kova`
- `x/script/vm.kova`
- `x/script/exec_*.kova`
- `x/script/native_bridge_*.kova`
- `tests/m1/a/**`
- `bench/m1/calls/**`

### `M1-B` — GC, Collectible Strings, Free-Lists, Dynamic Atoms & Memory Accounting
- `x/script/gc_contract.kova`
- `x/script/heap.kova`
- `x/script/value.kova`
- `x/script/atom.kova`
- `x/script/shape.kova`
- `x/script/ts/semantics.kova`
- `x/script/ts/builtins_collections.kova`
- `x/script/gc_*.kova`
- `x/script/heap_string_*.kova`
- `x/script/memory_*.kova`
- `tests/m1/b/**`
- `bench/m1/heap/**`

### `M1-C` — KBC1 Codec Port, Canonical Opcode Unification, Verifier & Publication
- `x/script/kbc_contract.kova`
- `x/script/kbc_*.kova`
- `x/script/module_loader_*.kova`
- `src/bytecode/wire_format/README.md`
- `src/bytecode/wire_format/codec.kova`
- `src/bytecode/wire_format/model.kova`
- `src/bytecode/wire_format/wire_format.kova`
- `src/bytecode/verifier/README.md`
- `src/bytecode/verifier/verifier.kova`
- `tests/dwu/018/**`
- `tests/dwu/118/**`
- `tests/m1/c/**`
- `fixtures/kbc1/**`

### Frozen Shared Files (M1-0 locked; modified only in coordinated M1-D integration)
- `docs/m1_contract_manifest.md`
- `x/script/m1_contract.kova`
- `x/script/m1_execution_types.kova`
- `x/script/m1_memory_types.kova`
- `x/script/m1_module_types.kova`
- `x/script/opcode.kova`
- `x/script/script.kova`
- `x/script/host.kova`
- `x/script/diagnostic.kova`
- `x/script/checkpoint.kova`
- `x/script/interrupt.kova`
- `x/script/rt_compat.kova`
- `x/script/fuel/budget.kova`
- `x/script/fuel/frame.kova`
- `x/script/fuel/interrupt.kova`
- `x/script/island/pool.kova`
- `x/script/ts/ast.kova`
- `x/script/ts/builtins_ids.kova`
- `x/script/ts/compiler.kova`
- `x/script/ts/lexer.kova`
- `x/script/ts/parser.kova`
- `x/script/ts/regexp.kova`
- `x/script/ts/regexp_case.kova`
- `x/script/ts/ts.kova`
- `x/script/ts/type_stripper.kova`
