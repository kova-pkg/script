/*---
description: Reflect.apply invokes function with this and args
esid: sec-ecmascript-language-expressions
---*/
function add(b) { return this.a + b; } assert.sameValue(Reflect.apply(add, { a: 20 }, [22]), 42);
