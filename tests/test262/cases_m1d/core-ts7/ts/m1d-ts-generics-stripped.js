/*---
description: TypeScript generic function stripped
esid: sec-ecmascript-language-expressions
---*/
function id<T>(x: T): T { return x; } assert.sameValue(id<number>(42), 42); assert.sameValue(id<string>("ok"), "ok");
