/*---
description: for-of iterates Set values and Map entries in insertion order
esid: sec-for-in-and-for-of-statements
features: [for-of, Set, Map]
flags: []
---*/
const set = new Set([3, 1, 2, 1]);
const sVals = [];
for (const v of set) sVals.push(v);
assert.compareArray(sVals, [3, 1, 2]);
const map = new Map([["x", 1], ["y", 2]]);
const mKeys = [];
const mVals = [];
for (const [k, v] of map) { mKeys.push(k); mVals.push(v); }
assert.compareArray(mKeys, ["x", "y"]);
assert.compareArray(mVals, [1, 2]);
