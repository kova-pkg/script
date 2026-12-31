/*---
description: JSON.stringify turns NaN and Infinity to null
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(JSON.stringify([NaN, Infinity, -Infinity]), "[null,null,null]");
