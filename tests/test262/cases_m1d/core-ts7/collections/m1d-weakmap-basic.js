/*---
description: WeakMap set/get/has/delete with object keys
esid: sec-ecmascript-language-expressions
---*/
const wm = new WeakMap(); const k = { id: 1 }; wm.set(k, "val"); assert.sameValue(wm.has(k), true); assert.sameValue(wm.get(k), "val"); assert.sameValue(wm.delete(k), true); assert.sameValue(wm.has(k), false);
