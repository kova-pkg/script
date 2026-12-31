/*---
description: Map set overwrites existing key without changing size
esid: sec-ecmascript-language-expressions
---*/
const m = new Map(); m.set("k", 1); m.set("k", 2); assert.sameValue(m.size, 1); assert.sameValue(m.get("k"), 2);
