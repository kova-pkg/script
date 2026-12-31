/*---
description: JSON.parse decodes nested objects and arrays preserving field values
esid: sec-json.parse
features: [JSON]
flags: []
---*/
const data = JSON.parse('{"name":"kova","nums":[1,2,3],"meta":{"ok":true}}');
assert.sameValue(data.name, "kova");
assert.compareArray(data.nums, [1, 2, 3]);
assert.sameValue(data.meta.ok, true);
