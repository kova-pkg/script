/*---
description: Array.sort string comparator
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(["pear", "apple", "orange"].sort().join(","), "apple,orange,pear");
