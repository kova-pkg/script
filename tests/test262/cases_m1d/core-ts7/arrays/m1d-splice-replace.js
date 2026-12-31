/*---
description: Array.splice replaces elements
esid: sec-ecmascript-language-expressions
---*/
const a = [1,2,3]; const d = a.splice(1, 1, 9, 8); assert.sameValue(d.join(","), "2"); assert.sameValue(a.join(","), "1,9,8,3");
