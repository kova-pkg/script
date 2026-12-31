/*---
description: JSON.stringify omits undefined/function object properties and emits null in arrays
esid: sec-json.stringify
features: [JSON]
flags: []
---*/
const out = JSON.stringify({ a: 1, b: undefined, c: () => {}, d: [1, undefined, 2] });
assert.sameValue(out, '{"a":1,"d":[1,null,2]}');
