/*---
description: Object spread merges and later keys override earlier
esid: sec-ecmascript-language-expressions
---*/
const a = { x: 1, y: 2 }; const b = { ...a, y: 9, z: 3 }; assert.sameValue(b.x, 1); assert.sameValue(b.y, 9); assert.sameValue(b.z, 3);
