/*---
description: String.padStart repeats multi-char fill
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("x".padStart(6, "ab"), "ababax");
