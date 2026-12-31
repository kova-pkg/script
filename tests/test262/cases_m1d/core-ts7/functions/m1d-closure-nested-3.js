/*---
description: Three-level nested closure captures outer bindings
esid: sec-ecmascript-language-expressions
---*/
function f(a) { return function(b) { return function(c) { return a + b + c; }; }; } assert.sameValue(f(10)(20)(12), 42);
