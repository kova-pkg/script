/*---
description: Function.prototype.bind fixes this and leading args
esid: sec-ecmascript-language-expressions
---*/
function f(b, c) { return this.a + b + c; } const g = f.bind({ a: 10 }, 20); assert.sameValue(g(12), 42);
