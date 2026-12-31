/*---
description: Multiple objects sharing shape stay independent
esid: sec-ecmascript-language-expressions
---*/
const a = { x: 1, y: 2 }; const b = { x: 3, y: 4 }; a.x = 10; assert.sameValue(a.x, 10); assert.sameValue(b.x, 3);
