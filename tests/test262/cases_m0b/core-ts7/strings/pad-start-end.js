/*---
description: padStart and padEnd repeat fillString and truncate fill to reach targetLength
esid: sec-string.prototype.padstart
features: [String.prototype.padStart]
flags: []
---*/
assert.sameValue("5".padStart(3, "0"), "005");
assert.sameValue("abc".padStart(7, "12"), "1212abc");
assert.sameValue("abc".padEnd(6, "xy"), "abcxyx");
assert.sameValue("hello".padStart(2, "0"), "hello");
