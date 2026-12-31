/*---
description: Postfix non-null assertions are erased while preserving expression evaluation
esid: sec-ecmascript-language-source-code
features: [typescript-strip]
flags: []
---*/
function getLen(s: string | null): number {
  return s!.length;
}
assert.sameValue(getLen("kova"), 4);
