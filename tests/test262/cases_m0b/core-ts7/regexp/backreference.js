/*---
description: Numeric backreference matches text identical to an earlier capture group
esid: sec-atomescape
features: [RegExp]
flags: []
---*/
// kova-expected-gap: backreferences are rejected by x.script.ts linear-time tagged-NFA RegExp engine
assert.sameValue(/(\w+) \1/.test("bye bye"), true);
assert.sameValue(/(\w+) \1/.test("bye hi"), false);
