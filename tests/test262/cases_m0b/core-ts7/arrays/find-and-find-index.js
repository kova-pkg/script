/*---
description: find and findIndex return the first matching element/index or undefined/-1
esid: sec-array.prototype.find
features: [Array]
flags: []
---*/
const items = [{ id: 1 }, { id: 2 }, { id: 3 }];
assert.sameValue(items.find((x) => x.id === 2), items[1]);
assert.sameValue(items.find((x) => x.id === 9), undefined);
assert.sameValue(items.findIndex((x) => x.id === 3), 2);
assert.sameValue(items.findIndex((x) => x.id === 9), -1);
