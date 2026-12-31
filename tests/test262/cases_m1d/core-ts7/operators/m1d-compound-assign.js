/*---
description: Compound arithmetic assignments
esid: sec-ecmascript-language-expressions
---*/
let x = 10; x += 5; x -= 3; x *= 4; x /= 2; x %= 10; assert.sameValue(x, 4);
