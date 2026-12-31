/*---
description: JSON.stringify replacer function transforms values and omits undefined results
esid: sec-json.stringify
features: [JSON]
flags: []
---*/
const out = JSON.stringify({ a: 1, secret: 2, b: 3 }, (k, v) => {
  if (k === "secret") return undefined;
  return typeof v === "number" ? v + 1 : v;
});
assert.sameValue(out, '{"a":2,"b":4}');
