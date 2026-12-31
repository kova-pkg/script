/*---
description: Custom toString participates in string coercion
esid: sec-ecmascript-language-expressions
---*/
const o = { toString() { return "hi"; } }; assert.sameValue(o + "!", "hi!");
