/*---
description: RegExp ^ and $ anchors
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(/^abc$/.test("abc"), true); assert.sameValue(/^abc$/.test("xabc"), false);
