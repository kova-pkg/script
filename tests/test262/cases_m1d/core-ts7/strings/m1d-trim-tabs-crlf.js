/*---
description: String.trim strips CR LF and tabs
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("\r\n\tabc\t\r\n".trim(), "abc");
