/*---
description: readonly modifiers and return type annotations erase cleanly on functions and objects
esid: sec-ecmascript-language-source-code
features: [typescript-strip]
flags: []
---*/
interface Box<T> { readonly value: T }
function unwrap<T>(b: Box<T>): T {
  return b.value;
}
assert.sameValue(unwrap<number>({ value: 99 }), 99);
