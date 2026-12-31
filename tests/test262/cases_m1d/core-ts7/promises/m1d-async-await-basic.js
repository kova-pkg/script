/*---
description: async/await sequences promises
esid: sec-ecmascript-language-expressions
flags: [async]
---*/
async function f() { const a = await Promise.resolve(20); const b = await 22; return a + b; } f().then(v => { assert.sameValue(v, 42); $DONE(); });
