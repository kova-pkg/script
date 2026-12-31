/*---
description: switch executes fallthrough until break
esid: sec-ecmascript-language-expressions
---*/
let s = ""; switch (2) { case 1: s += "1"; case 2: s += "2"; case 3: s += "3"; break; default: s += "d"; } assert.sameValue(s, "23");
