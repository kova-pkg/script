/*---
description: TypeScript non-null assertion ! stripped
esid: sec-ecmascript-language-expressions
---*/
const s: string | null = "hi"; assert.sameValue(s!.length, 2);
