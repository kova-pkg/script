/*---
description: WeakMap overwrites value for same key
esid: sec-ecmascript-language-expressions
---*/
const wm = new WeakMap(); const k = {}; wm.set(k, 1).set(k, 2); assert.sameValue(wm.get(k), 2);
