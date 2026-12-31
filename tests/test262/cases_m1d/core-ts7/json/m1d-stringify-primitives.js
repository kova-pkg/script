/*---
description: JSON.stringify primitives
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(JSON.stringify(42), "42"); assert.sameValue(JSON.stringify(true), "true"); assert.sameValue(JSON.stringify(null), "null"); assert.sameValue(JSON.stringify("hi"), '"hi"');
