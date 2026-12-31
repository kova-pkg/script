/*---
description: Map set/get/has/size
esid: sec-ecmascript-language-expressions
---*/
const m = new Map(); m.set("a", 1); m.set("b", 2); assert.sameValue(m.size, 2); assert.sameValue(m.get("a"), 1); assert.sameValue(m.has("c"), false);
