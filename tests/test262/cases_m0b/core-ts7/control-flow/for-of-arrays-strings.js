/*---
description: for-of iterates array elements and Unicode code points of strings
esid: sec-for-in-and-for-of-statements
features: [for-of]
flags: []
---*/
const nums = [];
for (const n of [10, 20, 30]) nums.push(n);
assert.compareArray(nums, [10, 20, 30]);
const chars = [];
for (const ch of "a😀b") chars.push(ch);
assert.compareArray(chars, ["a", "😀", "b"]);
