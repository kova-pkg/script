/*---
description: Generic type parameters and extends constraints are stripped cleanly
esid: sec-ecmascript-language-source-code
features: [typescript-strip]
flags: []
---*/
function pickId<T extends { id: number }>(item: T): number {
  return item.id;
}
assert.sameValue(pickId({ id: 7, label: "x" }), 7);
