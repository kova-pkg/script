/*---
description: Proxy deleteProperty trap
esid: sec-ecmascript-language-expressions
---*/
const t = { a: 1 }; const p = new Proxy(t, { deleteProperty(target, k) { if (k === "a") return false; delete target[k]; return true; } }); assert.sameValue(Reflect.deleteProperty(p, "a"), false); assert.sameValue(t.a, 1);
