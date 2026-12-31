/*---
description: new RegExp(pattern, flags)
esid: sec-ecmascript-language-expressions
---*/
const re = new RegExp("foo", "i"); assert.sameValue(re.test("FOOBAR"), true);
