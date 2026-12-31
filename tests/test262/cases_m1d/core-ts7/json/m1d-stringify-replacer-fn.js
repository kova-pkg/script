/*---
description: JSON.stringify function replacer
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(JSON.stringify({ a: 1, b: 2 }, (k, v) => typeof v === "number" ? v + 10 : v), '{"a":11,"b":12}');
