/*---
description: Map.prototype.getOrInsertComputed does not invoke callback when key exists
esid: sec-map.prototype.getorinsertcomputed
features: [upsert]
flags: []
---*/
let calls = 0;
const m = new Map([["present", 10]]);
assert.sameValue(m.getOrInsertComputed("present", () => { calls++; return 20; }), 10);
assert.sameValue(calls, 0);
assert.sameValue(m.getOrInsertComputed("missing", (k) => { calls++; return k.length; }), 7);
assert.sameValue(calls, 1);
