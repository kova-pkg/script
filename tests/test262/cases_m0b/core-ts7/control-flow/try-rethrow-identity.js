/*---
description: Rethrowing a caught error preserves the exact object identity
esid: sec-try-statement
features: [try-catch]
flags: []
---*/
const original = new Error("sentinel");
let seen = null;
try {
  try {
    throw original;
  } catch (e) {
    throw e;
  }
} catch (e2) {
  seen = e2;
}
assert.sameValue(seen, original);
