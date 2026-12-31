/*---
description: Numeric keys coerce to strings and read consistently
esid: sec-ecmascript-language-expressions
---*/
const o = { 1: "one", 2: "two" }; assert.sameValue(o[1], "one"); assert.sameValue(o["2"], "two");
