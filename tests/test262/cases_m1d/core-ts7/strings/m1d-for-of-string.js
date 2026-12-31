/*---
description: for-of iterates characters of a string
esid: sec-ecmascript-language-expressions
---*/
const out = []; for (const ch of "hi!") { out.push(ch); } assert.sameValue(out.join("-"), "h-i-!");
