/*---
description: Nested template literals evaluate correctly
esid: sec-ecmascript-language-expressions
---*/
const n = 5; assert.sameValue(`v=${`[${n * 2}]`}`, "v=[10]");
