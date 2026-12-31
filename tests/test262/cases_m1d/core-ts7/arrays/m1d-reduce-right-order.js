/*---
description: Array.reduceRight folds right-to-left
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(["a","b","c"].reduceRight((acc, v) => acc + v, ""), "cba");
