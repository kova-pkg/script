/*---
description: Object.prototype.toString reports internal class tags for built-in values
esid: sec-object.prototype.tostring
features: [Object]
flags: []
---*/
// kova-expected-gap: Object.prototype.toString.call returns incorrect internal class tag in x.script.ts
const tag = (v) => Object.prototype.toString.call(v);
assert.sameValue(tag(null), "[object Null]");
assert.sameValue(tag(undefined), "[object Undefined]");
assert.sameValue(tag([]), "[object Array]");
assert.sameValue(tag({}), "[object Object]");
assert.sameValue(tag(42), "[object Number]");
assert.sameValue(tag("hi"), "[object String]");
assert.sameValue(tag(true), "[object Boolean]");
