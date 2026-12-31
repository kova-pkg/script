/*---
description: String.repeat builds larger string accurately
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("x".repeat(100).length, 100);
