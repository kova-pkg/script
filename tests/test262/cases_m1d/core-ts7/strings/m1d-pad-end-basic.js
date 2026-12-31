/*---
description: String.padEnd pads to target length
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("5".padEnd(3, "0"), "500"); assert.sameValue("1234".padEnd(2, "0"), "1234");
