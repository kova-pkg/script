/*---
description: String.match returns matched substring
esid: sec-ecmascript-language-expressions
---*/
const m = "order-123".match(/\d+/); assert.sameValue(m[0], "123");
