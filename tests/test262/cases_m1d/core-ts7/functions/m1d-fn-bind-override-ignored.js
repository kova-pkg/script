/*---
description: Bound this cannot be overridden by call()
esid: sec-ecmascript-language-expressions
---*/
function getX() { return this.x; } const b = getX.bind({ x: 7 }); assert.sameValue(b.call({ x: 99 }), 7);
