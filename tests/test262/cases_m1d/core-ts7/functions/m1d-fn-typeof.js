/*---
description: typeof function is 'function'
esid: sec-ecmascript-language-expressions
---*/
function f() {} assert.sameValue(typeof f, "function"); assert.sameValue(typeof (() => {}), "function");
