/*---
description: Map handles 200 entries with deletes
esid: sec-ecmascript-language-expressions
---*/
const m = new Map(); for (let i = 0; i < 200; i++) m.set(i, i * 2); for (let i = 0; i < 100; i++) m.delete(i); assert.sameValue(m.size, 100); assert.sameValue(m.get(150), 300); assert.sameValue(m.get(50), undefined);
