/*---
description: Tagged templates expose cooked and raw strings arrays
esid: sec-tagged-templates
features: [template]
flags: []
---*/
function inspect(strings, a, b) {
  return {
    cooked: Array.from(strings),
    raw: Array.from(strings.raw),
    vals: [a, b],
  };
}
const r = inspect`hi\n${1}!${2}`;
assert.compareArray(r.cooked, ["hi\n", "!", ""]);
assert.compareArray(r.raw, ["hi\\n", "!", ""]);
assert.compareArray(r.vals, [1, 2]);
