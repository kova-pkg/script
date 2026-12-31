/*---
description: BigInt exponentiation overflow throws RangeError instead of trapping
esid: sec-ecmascript-language-expressions
---*/
let ok = false; try { const x = 2n ** 64n; } catch (e) { ok = e instanceof RangeError; } assert.sameValue(ok, true);
