/*---
description: JSON.stringify nested structures omits undefined object props
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(JSON.stringify({ a: 1, b: undefined, c: [true, null] }), '{"a":1,"c":[true,null]}');
