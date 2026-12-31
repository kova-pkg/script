/*---
description: String.prototype.match returns match array with captures or null when unmatched
esid: sec-string.prototype.match
features: [String, RegExp]
flags: []
---*/
const m = "order-42".match(/([a-z]+)-(\d+)/);
assert.sameValue(m[0], "order-42");
assert.sameValue(m[1], "order");
assert.sameValue(m[2], "42");
assert.sameValue("abc".match(/\d+/), null);
