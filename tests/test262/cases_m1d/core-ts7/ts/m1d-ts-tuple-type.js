/*---
description: TypeScript tuple annotation stripped
esid: sec-ecmascript-language-expressions
---*/
const pair: [string, number] = ["ok", 200]; assert.sameValue(pair[0] + pair[1], "ok200");
