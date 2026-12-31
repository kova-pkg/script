/*---
description: Map treats NaN as equal to NaN
esid: sec-ecmascript-language-expressions
---*/
const m = new Map(); m.set(NaN, "hit"); assert.sameValue(m.has(NaN), true); assert.sameValue(m.get(NaN), "hit");
