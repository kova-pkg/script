/*---
description: String.replaceAll replaces every occurrence
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("a-b-a-b-a".replaceAll("a", "X"), "X-b-X-b-X");
