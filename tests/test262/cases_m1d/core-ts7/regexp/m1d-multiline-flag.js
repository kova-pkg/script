/*---
description: RegExp /m matches line boundaries
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(/^two$/m.test("one\ntwo\nthree"), true);
