/*---
description: WeakMap returns undefined for absent key
esid: sec-ecmascript-language-expressions
---*/
const wm = new WeakMap(); assert.sameValue(wm.get({}), undefined); assert.sameValue(wm.has({}), false);
