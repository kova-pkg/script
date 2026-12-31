/*---
description: JSON.stringify array replacer acts as an ordered property allowlist
esid: sec-json.stringify
features: [JSON]
flags: []
---*/
// kova-expected-gap: JSON.stringify array replacer allowlist not implemented in x.script.ts
const out = JSON.stringify({ a: 1, b: 2, c: 3 }, ["c", "a"]);
assert.sameValue(out, '{"c":3,"a":1}');
