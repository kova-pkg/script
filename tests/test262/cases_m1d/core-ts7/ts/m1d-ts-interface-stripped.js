/*---
description: TypeScript interface declaration stripped
esid: sec-ecmascript-language-expressions
---*/
interface User { name: string; age: number; } const u: User = { name: "Ada", age: 30 }; assert.sameValue(u.name + ":" + u.age, "Ada:30");
