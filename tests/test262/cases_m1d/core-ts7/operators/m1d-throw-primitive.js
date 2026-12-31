/*---
description: Throwing and catching primitive values
esid: sec-ecmascript-language-expressions
---*/
let caught = null; try { throw "oops"; } catch (e) { caught = e; } assert.sameValue(caught, "oops");
