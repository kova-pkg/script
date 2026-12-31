/*---
description: switch matches using strict equality
esid: sec-ecmascript-language-expressions
---*/
let r = "miss"; switch ("1") { case 1: r = "num"; break; case "1": r = "str"; break; } assert.sameValue(r, "str");
