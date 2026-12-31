/*---
description: Function identity equality
esid: sec-ecmascript-language-expressions
---*/
function f() {} const g = f; assert.sameValue(f === g, true); assert.sameValue(f === function() {}, false);
