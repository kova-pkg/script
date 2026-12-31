/*---
description: Object.fromEntries constructs object from Map
esid: sec-ecmascript-language-expressions
---*/
const m = new Map([["k", 9]]); assert.sameValue(Object.fromEntries(m).k, 9);
