/*---
description: RegExp /i flag ignores case
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(/abc/i.test("AbC"), true);
