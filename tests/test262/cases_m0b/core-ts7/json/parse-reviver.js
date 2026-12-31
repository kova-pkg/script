/*---
description: JSON.parse reviver transforms values and deletes properties when returning undefined
esid: sec-json.parse
features: [JSON]
flags: []
---*/
const obj = JSON.parse('{"a":2,"drop":9,"b":3}', (k, v) => {
  if (k === "drop") return undefined;
  return typeof v === "number" ? v * 10 : v;
});
assert.sameValue(obj.a, 20);
assert.sameValue(obj.b, 30);
assert.sameValue(Object.hasOwn(obj, "drop"), false);
