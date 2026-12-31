/*---
description: Object.entries returns key-value pairs
esid: sec-ecmascript-language-expressions
---*/
const e = Object.entries({ x: 10, y: 20 }); assert.sameValue(e.length, 2); assert.sameValue(e[0][0] + "=" + e[0][1], "x=10"); assert.sameValue(e[1][0] + "=" + e[1][1], "y=20");
