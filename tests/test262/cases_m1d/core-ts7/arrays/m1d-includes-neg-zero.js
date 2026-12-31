/*---
description: Array.includes treats -0 and +0 as equal
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([-0].includes(0), true); assert.sameValue([0].includes(-0), true);
