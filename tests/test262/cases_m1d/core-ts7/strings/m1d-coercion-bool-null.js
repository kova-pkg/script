/*---
description: String concatenation with bool/null/undefined
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("" + true, "true"); assert.sameValue("" + null, "null"); assert.sameValue("" + undefined, "undefined");
