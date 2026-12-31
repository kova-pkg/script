/*---
description: Array.with replaces index immutably
esid: sec-ecmascript-language-expressions
---*/
const a = [1, 2, 3]; const b = a.with(-1, 99); assert.sameValue(a.join(","), "1,2,3"); assert.sameValue(b.join(","), "1,2,99");
