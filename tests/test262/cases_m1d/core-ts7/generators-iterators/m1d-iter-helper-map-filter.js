/*---
description: Iterator.from map/filter/take/toArray
esid: sec-ecmascript-language-expressions
---*/
const out = Iterator.from([1,2,3,4,5,6]).filter(x => x % 2 === 0).map(x => x * 10).take(2).toArray(); assert.sameValue(out.join(","), "20,40");
