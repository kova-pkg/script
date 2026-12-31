/*---
description: AggregateError stores errors array and message
esid: sec-ecmascript-language-expressions
---*/
const e = new AggregateError([new Error("a"), new Error("b")], "multi"); assert.sameValue(e.errors.length, 2); assert.sameValue(e.message, "multi");
