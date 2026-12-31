/*---
description: delete on missing property returns true
esid: sec-ecmascript-language-expressions
---*/
const o = {}; assert.sameValue(delete o.nope, true);
