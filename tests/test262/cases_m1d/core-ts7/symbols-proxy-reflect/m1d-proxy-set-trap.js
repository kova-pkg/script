/*---
description: Proxy set trap intercepts writes
esid: sec-ecmascript-language-expressions
---*/
const log = []; const t = {}; const p = new Proxy(t, { set(target, k, v) { log.push(k + "=" + v); target[k] = v; return true; } }); p.x = 5; assert.sameValue(t.x, 5); assert.sameValue(log[0], "x=5");
