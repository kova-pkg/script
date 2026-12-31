/*---
description: for-in iterates enumerable own keys
esid: sec-ecmascript-language-expressions
---*/
const keys = []; for (const k in { x: 1, y: 2 }) { keys.push(k); } assert.sameValue(keys.join(","), "x,y");
