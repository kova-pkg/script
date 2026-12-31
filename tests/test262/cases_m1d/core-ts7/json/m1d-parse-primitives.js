/*---
description: JSON.parse primitives
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(JSON.parse("42"), 42); assert.sameValue(JSON.parse("true"), true); assert.sameValue(JSON.parse("null"), null); assert.sameValue(JSON.parse('"hi"'), "hi");
