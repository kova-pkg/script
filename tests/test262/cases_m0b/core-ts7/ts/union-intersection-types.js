/*---
description: Union, intersection, and optional properties are erased cleanly
esid: sec-ecmascript-language-source-code
features: [typescript-strip]
flags: []
---*/
type A = { a: number };
type B = { b?: string };
type AB = A & B;
function render(v: AB | number): string {
  if (typeof v === "number") return String(v);
  return v.a + ":" + (v.b ?? "none");
}
assert.sameValue(render(5), "5");
assert.sameValue(render({ a: 1 }), "1:none");
assert.sameValue(render({ a: 2, b: "ok" }), "2:ok");
