/*---
description: Object.keys/values/entries on empty object
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Object.keys({}).length, 0); assert.sameValue(Object.values({}).length, 0); assert.sameValue(Object.entries({}).length, 0);
