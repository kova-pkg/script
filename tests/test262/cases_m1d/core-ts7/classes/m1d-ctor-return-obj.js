/*---
description: Constructor returning object overrides this
esid: sec-ecmascript-language-expressions
---*/
class Weird { constructor() { return { ok: true }; } } const w = new Weird(); assert.sameValue(w.ok, true); assert.sameValue(w instanceof Weird, false);
