/*---
description: Map.groupBy groups items by callback key
esid: sec-ecmascript-language-expressions
---*/
const g = Map.groupBy([1, 2, 3, 4], n => n % 2 === 0 ? "even" : "odd"); assert.sameValue(g.get("even").join(","), "2,4"); assert.sameValue(g.get("odd").join(","), "1,3");
