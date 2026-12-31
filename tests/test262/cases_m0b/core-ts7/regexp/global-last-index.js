/*---
description: Global RegExp advances lastIndex across calls and resets to 0 after mismatch
esid: sec-regexp.prototype.exec
features: [RegExp]
flags: []
---*/
const re = /\d+/g;
assert.sameValue(re.exec("a1 b22 c333")[0], "1");
assert.sameValue(re.exec("a1 b22 c333")[0], "22");
assert.sameValue(re.exec("a1 b22 c333")[0], "333");
assert.sameValue(re.exec("a1 b22 c333"), null);
assert.sameValue(re.lastIndex, 0);
