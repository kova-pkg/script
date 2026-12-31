/*---
description: JSON.stringify serializes primitives and maps NaN/Infinity to null
esid: sec-json.stringify
features: [JSON]
flags: []
---*/
assert.sameValue(JSON.stringify(null), "null");
assert.sameValue(JSON.stringify(true), "true");
assert.sameValue(JSON.stringify(42), "42");
assert.sameValue(JSON.stringify(NaN), "null");
assert.sameValue(JSON.stringify(Infinity), "null");
assert.sameValue(JSON.stringify(undefined), undefined);
