/*---
description: Nested object destructuring
esid: sec-ecmascript-language-expressions
---*/
const { user: { name, age } } = { user: { name: "Ada", age: 30 } }; assert.sameValue(name, "Ada"); assert.sameValue(age, 30);
