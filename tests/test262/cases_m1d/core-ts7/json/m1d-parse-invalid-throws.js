/*---
description: JSON.parse throws SyntaxError on invalid input
esid: sec-ecmascript-language-expressions
---*/
let ok = false; try { JSON.parse("{bad"); } catch (e) { ok = e instanceof SyntaxError; } assert.sameValue(ok, true);
