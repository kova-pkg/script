/*---
description: Error.isError returns false for primitives and plain error-like objects
esid: sec-error.iserror
features: [is-error]
flags: []
---*/
assert.sameValue(Error.isError(null), false);
assert.sameValue(Error.isError(undefined), false);
assert.sameValue(Error.isError({ name: "Error", message: "fake" }), false);
assert.sameValue(Error.isError("Error"), false);
