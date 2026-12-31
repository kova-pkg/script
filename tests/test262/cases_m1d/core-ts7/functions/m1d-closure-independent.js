/*---
description: Separate closure invocations have independent state
esid: sec-ecmascript-language-expressions
---*/
function make() { let x = 0; return () => ++x; } const a = make(); const b = make(); assert.sameValue(a(), 1); assert.sameValue(a(), 2); assert.sameValue(b(), 1);
