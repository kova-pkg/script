/*---
description: Object.prototype.hasOwnProperty checks own property presence
esid: sec-object.prototype.hasownproperty
features: [Object]
flags: []
---*/
const obj = { present: undefined };
assert.sameValue(obj.hasOwnProperty("present"), true);
assert.sameValue(obj.hasOwnProperty("absent"), false);
assert.sameValue(obj.hasOwnProperty("hasOwnProperty"), false);
