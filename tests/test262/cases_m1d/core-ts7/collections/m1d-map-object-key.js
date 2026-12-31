/*---
description: Map uses reference identity for object keys
esid: sec-ecmascript-language-expressions
---*/
const k1 = {}; const k2 = {}; const m = new Map(); m.set(k1, 10); assert.sameValue(m.get(k1), 10); assert.sameValue(m.get(k2), undefined);
