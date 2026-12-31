/*---
description: Setting array length truncates elements
esid: sec-ecmascript-language-expressions
---*/
const a = [1, 2, 3, 4, 5]; a.length = 2; assert.sameValue(a.join(","), "1,2"); assert.sameValue(a[2], undefined);
