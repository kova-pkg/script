/*---
description: Built-in Error subclasses preserve instanceof and name
esid: sec-ecmascript-language-expressions
---*/
for (const [C, name] of [[TypeError, "TypeError"], [RangeError, "RangeError"], [ReferenceError, "ReferenceError"], [SyntaxError, "SyntaxError"]]) { const e = new C("m"); assert.sameValue(e instanceof Error, true); assert.sameValue(e instanceof C, true); assert.sameValue(e.name, name); }
