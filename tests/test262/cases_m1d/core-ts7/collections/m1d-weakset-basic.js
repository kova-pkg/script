/*---
description: WeakSet add/has/delete
esid: sec-ecmascript-language-expressions
---*/
const ws = new WeakSet(); const o = {}; ws.add(o); assert.sameValue(ws.has(o), true); assert.sameValue(ws.delete(o), true); assert.sameValue(ws.has(o), false);
