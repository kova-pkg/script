/*---
description: Own property shadows prototype without mutating prototype
esid: sec-ecmascript-language-expressions
---*/
const p = { x: 1 }; const o = Object.create(p); o.x = 9; assert.sameValue(o.x, 9); assert.sameValue(p.x, 1);
