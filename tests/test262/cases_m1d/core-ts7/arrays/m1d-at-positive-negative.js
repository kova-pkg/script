/*---
description: Array.at supports positive and negative indexing
esid: sec-ecmascript-language-expressions
---*/
const a = [10, 20, 30]; assert.sameValue(a.at(0), 10); assert.sameValue(a.at(-1), 30); assert.sameValue(a.at(-4), undefined);
