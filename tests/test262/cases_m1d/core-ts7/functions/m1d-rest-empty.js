/*---
description: Rest parameters produce empty array when omitted
esid: sec-ecmascript-language-expressions
---*/
function f(a, ...rest) { return rest.length; } assert.sameValue(f(1), 0);
