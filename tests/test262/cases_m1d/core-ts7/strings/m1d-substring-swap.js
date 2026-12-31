/*---
description: String.substring swaps reversed indices and clamps negatives
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("abcdef".substring(4, 1), "bcd"); assert.sameValue("abcdef".substring(-3, 2), "ab");
