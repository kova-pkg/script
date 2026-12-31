/*---
description: Error.prototype.toString formats name and message consistently
esid: sec-error.prototype.tostring
features: [Error]
flags: []
---*/
assert.sameValue(new TypeError("nope").toString(), "TypeError: nope");
assert.sameValue(new Error("").toString(), "Error");
