/*---
description: Array.prototype.sort uses UTF-16 lexicographic order by default and honors comparators
esid: sec-array.prototype.sort
features: [Array]
flags: []
---*/
const nums = [10, 2, 1, 20];
assert.compareArray(nums.sort(), [1, 10, 2, 20]);
assert.compareArray(nums.sort((a, b) => a - b), [1, 2, 10, 20]);
