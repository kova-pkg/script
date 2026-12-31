/*---
description: Upvalue survives try block throw
esid: sec-ecmascript-language-expressions
---*/
let get; try { let x = 55; get = () => x; throw 1; } catch (_) {} assert.sameValue(get(), 55);
