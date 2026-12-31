/*---
description: RegExp alternation with |
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(/cat|dog/.test("my dog"), true); assert.sameValue(/cat|dog/.test("my bird"), false);
