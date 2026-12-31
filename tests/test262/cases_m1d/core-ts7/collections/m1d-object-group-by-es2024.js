/*---
description: Object.groupBy groups items into object
esid: sec-ecmascript-language-expressions
---*/
const g = Object.groupBy(["a", "bb", "c", "dd"], s => s.length); assert.sameValue(g[1].join(","), "a,c"); assert.sameValue(g[2].join(","), "bb,dd");
