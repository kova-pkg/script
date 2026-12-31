/*---
description: Iterator.from drop skips prefix
esid: sec-ecmascript-language-expressions
---*/
const out = Iterator.from([10,20,30,40]).drop(2).toArray(); assert.sameValue(out.join(","), "30,40");
