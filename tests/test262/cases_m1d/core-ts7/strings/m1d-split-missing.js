/*---
description: String.split when delimiter absent returns single element
esid: sec-ecmascript-language-expressions
---*/
const r = "hello".split(","); assert.sameValue(r.length, 1); assert.sameValue(r[0], "hello");
