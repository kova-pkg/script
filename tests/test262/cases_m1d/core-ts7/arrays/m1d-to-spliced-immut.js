/*---
description: Array.toSpliced returns new spliced array
esid: sec-ecmascript-language-expressions
---*/
const a = [1, 2, 3, 4]; const b = a.toSpliced(1, 2, 9); assert.sameValue(a.join(","), "1,2,3,4"); assert.sameValue(b.join(","), "1,9,4");
