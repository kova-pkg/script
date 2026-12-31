/*---
description: String.padStart/padEnd default fill is space
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("a".padStart(3), "  a"); assert.sameValue("a".padEnd(3), "a  ");
