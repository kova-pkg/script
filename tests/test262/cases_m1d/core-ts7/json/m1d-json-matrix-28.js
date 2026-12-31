/*---
description: JSON round-trip matrix case 28
esid: sec-ecmascript-language-expressions
---*/
const s = "{\"id\":28,\"name\":\"item_28\",\"ok\":true,\"vals\":[28,29,30]}";
const p = JSON.parse(s);
assert.sameValue(p.id, 28);
assert.sameValue(p.name, "item_28");
assert.sameValue(p.ok, true);
assert.sameValue(p.vals.join(","), "28,29,30");
