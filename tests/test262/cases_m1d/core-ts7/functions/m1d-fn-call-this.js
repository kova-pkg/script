/*---
description: Function.prototype.call binds this and args
esid: sec-ecmascript-language-expressions
---*/
function add(b, c) { return this.a + b + c; } assert.sameValue(add.call({ a: 10 }, 20, 12), 42);
