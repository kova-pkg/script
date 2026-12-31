/*---
description: String length counts UTF-16 code units and bracket indexing yields single units
esid: sec-properties-of-string-instances-length
features: [String]
flags: []
---*/
assert.sameValue("hello".length, 5);
assert.sameValue("hello"[1], "e");
assert.sameValue("hello"[99], undefined);
assert.sameValue("😀".length, 2);
