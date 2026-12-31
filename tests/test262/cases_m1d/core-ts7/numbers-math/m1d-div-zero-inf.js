/*---
description: Division by zero produces signed Infinity or NaN
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(1 / 0, Infinity); assert.sameValue(-1 / 0, -Infinity); assert.sameValue(Number.isNaN(0 / 0), true);
