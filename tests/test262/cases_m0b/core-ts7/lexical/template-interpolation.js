/*---
description: Template literals evaluate embedded expressions in source order and coerce to string
esid: sec-template-literals
features: [template]
flags: []
---*/
const order = [];
const tag = (name, val) => { order.push(name); return val; };
const result = `a:${tag("first", 1)},b:${tag("second", true)},c:${tag("third", null)}`;
assert.sameValue(result, "a:1,b:true,c:null");
assert.compareArray(order, ["first", "second", "third"]);
