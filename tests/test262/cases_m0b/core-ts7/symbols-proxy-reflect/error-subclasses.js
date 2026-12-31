/*---
description: Standard Error subclasses set name, message, and inherit from Error
esid: sec-error-objects
features: [Error]
flags: []
---*/
const e1 = new TypeError("bad type");
const e2 = new RangeError("bad range");
const e3 = new ReferenceError("bad ref");
const e4 = new SyntaxError("bad syntax");
for (const [e, name] of [[e1, "TypeError"], [e2, "RangeError"], [e3, "ReferenceError"], [e4, "SyntaxError"]]) {
  assert.sameValue(e instanceof Error, true);
  assert.sameValue(e.name, name);
  assert.sameValue(Error.isError(e), true);
}
