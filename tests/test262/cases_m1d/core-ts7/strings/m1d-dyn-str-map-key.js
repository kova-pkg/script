/*---
description: Dynamic heap string matches literal key in Map
esid: sec-ecmascript-language-expressions
---*/
const m = new Map(); m.set("k" + 9, "yes"); assert.sameValue(m.get("k9"), "yes");
