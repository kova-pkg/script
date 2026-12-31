/*---
description: Array.prototype.splice removes and inserts in place and returns deleted items
esid: sec-array.prototype.splice
features: [Array]
flags: []
---*/
const a = [1, 2, 3, 4, 5];
const removed = a.splice(1, 2, 20, 30, 35);
assert.compareArray(removed, [2, 3]);
assert.compareArray(a, [1, 20, 30, 35, 4, 5]);
