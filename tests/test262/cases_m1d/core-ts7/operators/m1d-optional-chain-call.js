/*---
description: Optional chaining method call
esid: sec-ecmascript-language-expressions
---*/
const o = { f: x => x + 1 }; assert.sameValue(o.f?.(41), 42); assert.sameValue(o.missing?.(41), undefined);
