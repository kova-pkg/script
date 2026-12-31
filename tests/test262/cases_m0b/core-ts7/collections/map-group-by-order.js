/*---
description: Map.groupBy preserves group order and element order within each group
esid: sec-map.groupby
features: [array-grouping]
flags: []
---*/
const grouped = Map.groupBy([1, 2, 3, 4, 5], (n) => (n % 2 === 0 ? "even" : "odd"));
assert.compareArray(Array.from(grouped.keys()), ["odd", "even"]);
assert.compareArray(grouped.get("odd"), [1, 3, 5]);
assert.compareArray(grouped.get("even"), [2, 4]);
