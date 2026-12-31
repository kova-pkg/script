/*---
description: JSON.stringify throws TypeError on circular object references
esid: sec-json.stringify
features: [JSON]
flags: []
---*/
const cyc = {};
cyc.self = cyc;
assert.throws(TypeError, () => JSON.stringify(cyc));
