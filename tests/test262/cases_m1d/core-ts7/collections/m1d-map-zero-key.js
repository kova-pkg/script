/*---
description: Map normalizes -0 and +0 keys
esid: sec-ecmascript-language-expressions
---*/
const m = new Map(); m.set(-0, "z"); assert.sameValue(m.get(+0), "z");
