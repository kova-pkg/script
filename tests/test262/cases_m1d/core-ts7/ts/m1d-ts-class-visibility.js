/*---
description: TypeScript class field type annotations stripped
esid: sec-ecmascript-language-expressions
---*/
class Box<T> { value: T; constructor(v: T) { this.value = v; } } assert.sameValue(new Box<number>(9).value, 9);
