/*---
description: try/catch/finally execution order
esid: sec-ecmascript-language-expressions
---*/
const log = []; try { log.push("t"); throw new Error("boom"); } catch (e) { log.push("c"); } finally { log.push("f"); } assert.sameValue(log.join(","), "t,c,f");
