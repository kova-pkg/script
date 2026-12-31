/*---
description: String.charAt basic and out of range
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("xyz".charAt(1), "y"); assert.sameValue("xyz".charAt(9), ""); assert.sameValue("xyz".charAt(-1), "");
