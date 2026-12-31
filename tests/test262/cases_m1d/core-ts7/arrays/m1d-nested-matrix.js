/*---
description: 2D array indexing and mutation
esid: sec-ecmascript-language-expressions
---*/
const m = [[1, 2], [3, 4]]; m[1][0] = 9; assert.sameValue(m[0][1] + m[1][0], 11);
