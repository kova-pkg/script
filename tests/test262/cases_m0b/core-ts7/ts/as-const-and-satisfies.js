/*---
description: as assertions and satisfies expressions preserve underlying runtime objects
esid: sec-ecmascript-language-source-code
features: [typescript-strip]
flags: []
---*/
const cfg = { mode: "fast", retries: 3 } as const satisfies { mode: string; retries: number };
assert.sameValue(cfg.mode, "fast");
assert.sameValue(cfg.retries, 3);
const n: unknown = 42;
assert.sameValue((n as number) + 1, 43);
