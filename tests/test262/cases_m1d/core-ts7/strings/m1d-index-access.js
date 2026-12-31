/*---
description: String bracket indexing
esid: sec-ecmascript-language-expressions
---*/
const s = "abcdef"; assert.sameValue(s[0], "a"); assert.sameValue(s[5], "f"); assert.sameValue(s[6], undefined);
