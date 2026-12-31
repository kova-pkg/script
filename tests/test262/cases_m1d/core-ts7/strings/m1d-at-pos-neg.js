/*---
description: String.at supports negative indices
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("abcd".at(0), "a"); assert.sameValue("abcd".at(-1), "d"); assert.sameValue("abcd".at(-5), undefined);
