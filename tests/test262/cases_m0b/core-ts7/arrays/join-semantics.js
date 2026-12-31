/*---
description: Array.prototype.join converts null and undefined to empty strings and uses comma by default
esid: sec-array.prototype.join
features: [Array]
flags: []
---*/
assert.sameValue([1, 2, 3].join(), "1,2,3");
assert.sameValue([1, null, undefined, 2].join("-"), "1---2");
assert.sameValue([].join("-"), "");
