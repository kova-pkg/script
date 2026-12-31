/*---
description: JSON.stringify pretty-prints with numeric or string indentation
esid: sec-json.stringify
features: [JSON]
flags: []
---*/
// kova-expected-gap: JSON.stringify space indentation argument not implemented in x.script.ts
assert.sameValue(JSON.stringify({ a: 1 }, null, 2), '{\n  "a": 1\n}');
assert.sameValue(JSON.stringify({ a: 1 }, null, "--"), '{\n--"a": 1\n}');
