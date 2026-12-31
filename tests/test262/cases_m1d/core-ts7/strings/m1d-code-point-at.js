/*---
description: String.codePointAt handles ASCII and BMP
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("A".codePointAt(0), 65); assert.sameValue("".codePointAt(0), undefined);
