/*---
description: Object.groupBy coerces returned group keys to property keys
esid: sec-object.groupby
features: [array-grouping]
flags: []
---*/
const grouped = Object.groupBy(["ant", "ape", "bat"], (s) => s[0]);
assert.compareArray(grouped.a, ["ant", "ape"]);
assert.compareArray(grouped.b, ["bat"]);
