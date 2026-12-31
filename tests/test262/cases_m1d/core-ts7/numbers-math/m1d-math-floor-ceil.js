/*---
description: Math.floor and Math.ceil on positives and negatives
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Math.floor(2.9), 2); assert.sameValue(Math.floor(-2.1), -3); assert.sameValue(Math.ceil(2.1), 3); assert.sameValue(Math.ceil(-2.9), -2);
