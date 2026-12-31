/*---
description: String.trimStart and trimEnd
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("  abc  ".trimStart(), "abc  "); assert.sameValue("  abc  ".trimEnd(), "  abc");
