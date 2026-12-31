/*---
description: Class expression assigned to variable
esid: sec-ecmascript-language-expressions
---*/
const Greeter = class { hi(n) { return "hi " + n; } }; assert.sameValue(new Greeter().hi("world"), "hi world");
