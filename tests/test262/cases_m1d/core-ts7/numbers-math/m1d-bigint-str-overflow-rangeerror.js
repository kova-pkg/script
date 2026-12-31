/*---
description: BigInt(string) beyond i64 throws RangeError instead of trapping
esid: sec-ecmascript-language-expressions
---*/
let ok = false; try { BigInt("1234567890123456789012345"); } catch (e) { ok = e instanceof RangeError; } assert.sameValue(ok, true);
