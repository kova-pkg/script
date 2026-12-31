/*---
description: Global RegExp advances lastIndex
esid: sec-ecmascript-language-expressions
---*/
const re = /\d+/g; assert.sameValue(re.exec("a1 b22")[0], "1"); assert.sameValue(re.exec("a1 b22")[0], "22"); assert.sameValue(re.exec("a1 b22"), null);
