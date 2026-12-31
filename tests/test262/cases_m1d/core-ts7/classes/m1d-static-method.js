/*---
description: Class static method
esid: sec-ecmascript-language-expressions
---*/
class MathX { static double(n) { return n * 2; } } assert.sameValue(MathX.double(21), 42);
