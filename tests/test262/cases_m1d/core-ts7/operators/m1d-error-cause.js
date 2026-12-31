/*---
description: Error options cause property
esid: sec-ecmascript-language-expressions
---*/
const root = new Error("root"); const err = new Error("wrap", { cause: root }); assert.sameValue(err.cause, root);
