/*---
description: typeof returns standard ECMAScript type tags across primitives, null, and functions
esid: sec-typeof-operator
features: [operators]
flags: []
---*/
assert.sameValue(typeof undefined, "undefined");
assert.sameValue(typeof null, "object");
assert.sameValue(typeof true, "boolean");
assert.sameValue(typeof 42, "number");
assert.sameValue(typeof "hi", "string");
assert.sameValue(typeof Symbol("s"), "symbol");
assert.sameValue(typeof 10n, "bigint");
assert.sameValue(typeof {}, "object");
assert.sameValue(typeof [], "object");
assert.sameValue(typeof (() => {}), "function");
assert.sameValue(typeof undeclaredIdentifierXyz, "undefined");
