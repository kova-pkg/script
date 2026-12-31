/*---
description: TypeScript type alias with union stripped
esid: sec-ecmascript-language-expressions
---*/
type Id = string | number; const a: Id = "x"; const b: Id = 7; assert.sameValue(a + b, "x7");
