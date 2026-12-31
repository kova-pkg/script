/*---
description: try/catch supports omitting the catch parameter binding
esid: sec-try-statement
features: [optional-catch-binding]
flags: []
---*/
let recovered = false;
try {
  throw new Error("boom");
} catch {
  recovered = true;
}
assert.sameValue(recovered, true);
