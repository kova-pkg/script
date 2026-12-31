/*---
description: Loop let binding creates fresh closure per iteration
esid: sec-ecmascript-language-expressions
---*/
const fns = []; for (let i = 0; i < 5; i++) { fns.push(() => i * 2); } assert.sameValue(fns.map(f => f()).join(","), "0,2,4,6,8");
