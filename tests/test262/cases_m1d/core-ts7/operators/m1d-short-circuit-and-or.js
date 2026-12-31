/*---
description: Short-circuit evaluation prevents RHS side effects
esid: sec-ecmascript-language-expressions
---*/
let hits = 0; const side = () => { hits++; return true; }; false && side(); true || side(); assert.sameValue(hits, 0);
