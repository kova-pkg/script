/*---
description: try/catch catches rejected await
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
async function f() { try { await Promise.reject("nope"); return 0; } catch (e) { return e === "nope" ? 1 : 2; } } f().then(v => { assert.sameValue(v, 1); $DONE(); });
