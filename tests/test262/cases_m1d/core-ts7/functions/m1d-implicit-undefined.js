/*---
description: Function without return yields undefined
esid: sec-ecmascript-language-expressions
---*/
function noop() {} assert.sameValue(noop(), undefined);
