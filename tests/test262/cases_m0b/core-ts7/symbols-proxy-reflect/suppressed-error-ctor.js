/*---
description: SuppressedError records error, suppressed, and message properties
esid: sec-suppressederror
features: [explicit-resource-management]
flags: []
---*/
const err = new Error("primary");
const sup = new Error("secondary");
const se = new SuppressedError(err, sup, "both failed");
assert.sameValue(se instanceof Error, true);
assert.sameValue(se.name, "SuppressedError");
assert.sameValue(se.error, err);
assert.sameValue(se.suppressed, sup);
assert.sameValue(se.message, "both failed");
