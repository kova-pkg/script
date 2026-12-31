/*---
description: typeof across all JS primitive types
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(typeof undefined, "undefined"); assert.sameValue(typeof null, "object"); assert.sameValue(typeof true, "boolean"); assert.sameValue(typeof 1, "number"); assert.sameValue(typeof "a", "string"); assert.sameValue(typeof Symbol(), "symbol"); assert.sameValue(typeof {}, "object"); assert.sameValue(typeof (() => {}), "function");
