/*---
description: Repeated dynamic concatenation matches expected length
esid: sec-ecmascript-language-expressions
---*/
let s = ""; for (let i = 0; i < 50; i++) { s += "ab"; } assert.sameValue(s.length, 100); assert.sameValue(s.slice(0, 6), "ababab");
