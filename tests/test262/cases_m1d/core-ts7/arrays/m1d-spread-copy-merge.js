/*---
description: Array spread copies and merges arrays
esid: sec-ecmascript-language-expressions
---*/
const a = [1, 2]; const b = [3, 4]; assert.sameValue([0, ...a, ...b, 5].join(","), "0,1,2,3,4,5");
