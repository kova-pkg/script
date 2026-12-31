/*---
description: A throw in finally replaces a pending throw from try or catch
esid: sec-try-statement-runtime-semantics-evaluation
features: [try-finally]
flags: []
---*/
let caught = null;
try {
  try {
    throw new TypeError("first");
  } finally {
    throw new RangeError("second");
  }
} catch (err) {
  caught = err;
}
assert.sameValue(caught.name, "RangeError");
assert.sameValue(caught.message, "second");
