/*---
description: TypeScript as assertion stripped
esid: sec-ecmascript-language-expressions
---*/
const v: unknown = 42; assert.sameValue((v as number) + 0, 42);
