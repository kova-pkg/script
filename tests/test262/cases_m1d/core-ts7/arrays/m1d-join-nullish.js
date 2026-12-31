/*---
description: Array.join formats null and undefined as empty string
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1, null, undefined, 2].join(","), "1,,,2");
