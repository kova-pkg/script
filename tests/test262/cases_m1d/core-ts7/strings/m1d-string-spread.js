/*---
description: Array spread over string splits characters
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([..."abc"].join(","), "a,b,c");
