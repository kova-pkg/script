/*---
description: String.padStart pads to target length
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("5".padStart(3, "0"), "005"); assert.sameValue("1234".padStart(2, "0"), "1234");
