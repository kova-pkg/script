/*---
description: Array.join custom and empty separator
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(["a","b","c"].join("-"), "a-b-c"); assert.sameValue(["a","b"].join(""), "ab");
