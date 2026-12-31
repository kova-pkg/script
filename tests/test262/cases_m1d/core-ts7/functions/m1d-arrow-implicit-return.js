/*---
description: Arrow implicit expression return
esid: sec-ecmascript-language-expressions
---*/
const sq = x => x * x; assert.sameValue(sq(7), 49);
