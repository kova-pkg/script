/*---
description: String.prototype.replaceAll replaces every occurrence of a string pattern
esid: sec-string.prototype.replaceall
features: [String.prototype.replaceAll]
flags: []
---*/
assert.sameValue("a-b-a-b-a".replaceAll("a", "X"), "X-b-X-b-X");
assert.sameValue("aaaa".replaceAll("aa", "b"), "bb");
