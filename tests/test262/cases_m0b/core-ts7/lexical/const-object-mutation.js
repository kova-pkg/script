/*---
description: const prevents rebinding while allowing mutation of referenced object properties
esid: sec-let-and-const-declarations
features: [const]
flags: []
---*/
const obj = { count: 1 };
obj.count += 2;
obj.extra = true;
assert.sameValue(obj.count, 3);
assert.sameValue(obj.extra, true);
