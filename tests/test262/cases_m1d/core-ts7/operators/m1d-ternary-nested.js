/*---
description: Nested conditional ternary operator
esid: sec-ecmascript-language-expressions
---*/
const f = n => n < 0 ? "neg" : n === 0 ? "zero" : "pos"; assert.sameValue(f(-1), "neg"); assert.sameValue(f(0), "zero"); assert.sameValue(f(1), "pos");
