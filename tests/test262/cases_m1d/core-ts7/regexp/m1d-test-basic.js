/*---
description: RegExp.test matches and rejects
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(/hello/.test("say hello!"), true); assert.sameValue(/hello/.test("bye"), false);
