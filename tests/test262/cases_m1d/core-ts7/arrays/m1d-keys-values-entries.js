/*---
description: Array keys/values/entries iterators
esid: sec-ecmascript-language-expressions
---*/
const a = ["x", "y"]; assert.sameValue(Array.from(a.keys()).join(","), "0,1"); assert.sameValue(Array.from(a.values()).join(","), "x,y");
