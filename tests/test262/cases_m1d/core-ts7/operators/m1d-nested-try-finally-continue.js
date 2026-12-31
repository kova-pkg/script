/*---
description: continue through finally executes finally
esid: sec-ecmascript-language-expressions
---*/
const log = []; for (let i = 0; i < 3; i++) { try { if (i === 1) continue; log.push("t" + i); } finally { log.push("f" + i); } } assert.sameValue(log.join(","), "t0,f0,f1,t2,f2");
