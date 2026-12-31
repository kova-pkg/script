/*---
description: Array.toReversed returns new reversed array
esid: sec-ecmascript-language-expressions
---*/
const a = [1, 2, 3]; const b = a.toReversed(); assert.sameValue(a.join(","), "1,2,3"); assert.sameValue(b.join(","), "3,2,1");
