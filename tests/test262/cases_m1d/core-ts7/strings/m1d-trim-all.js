/*---
description: String.trim removes leading and trailing whitespace
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("  hi \t\n ".trim(), "hi"); assert.sameValue("   ".trim(), "");
