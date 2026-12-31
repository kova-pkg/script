/*---
description: Destructured object parameter with default
esid: sec-ecmascript-language-expressions
---*/
function f({ a, b = 10 }) { return a + b; } assert.sameValue(f({ a: 5 }), 15);
