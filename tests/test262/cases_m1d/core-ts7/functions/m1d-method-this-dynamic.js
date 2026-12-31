/*---
description: Method receiver depends on call site
esid: sec-ecmascript-language-expressions
---*/
function who() { return this.name; } const a = { name: "A", who }; const b = { name: "B", who }; assert.sameValue(a.who(), "A"); assert.sameValue(b.who(), "B");
