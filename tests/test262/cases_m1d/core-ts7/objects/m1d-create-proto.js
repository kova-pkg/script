/*---
description: Object.create sets prototype chain
esid: sec-ecmascript-language-expressions
---*/
const p = { greet() { return "hi"; } }; const o = Object.create(p); assert.sameValue(o.greet(), "hi"); assert.sameValue(Object.getPrototypeOf(o), p);
