/*---
description: TypeScript parameter and return annotations stripped
esid: sec-ecmascript-language-expressions
---*/
function add(a: number, b: number): number { return a + b; } assert.sameValue(add(20, 22), 42);
