/*---
description: Function.prototype.apply binds this and arg array
esid: sec-ecmascript-language-expressions
---*/
function add(b, c) { return this.a + b + c; } assert.sameValue(add.apply({ a: 10 }, [20, 12]), 42);
