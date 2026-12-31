/*---
description: Array.map transforms values with index
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([10, 20, 30].map((v, i) => v + i).join(","), "10,21,32");
