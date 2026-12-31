/*---
description: RegExp.exec captures groups
esid: sec-ecmascript-language-expressions
---*/
const m = /(\w+)=(\d+)/.exec("count=42"); assert.sameValue(m[0], "count=42"); assert.sameValue(m[1], "count"); assert.sameValue(m[2], "42");
