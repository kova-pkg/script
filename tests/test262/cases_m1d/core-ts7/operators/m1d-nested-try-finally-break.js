/*---
description: break through finally executes finally before jumping
esid: sec-ecmascript-language-expressions
---*/
const log = []; for (let i = 0; i < 3; i++) { try { log.push("t" + i); if (i === 1) break; } finally { log.push("f" + i); } } assert.sameValue(log.join(","), "t0,f0,t1,f1");
