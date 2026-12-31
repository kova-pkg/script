/*---
description: Default parameter values trigger on undefined
esid: sec-ecmascript-language-expressions
---*/
function greet(name = "world") { return "hi " + name; } assert.sameValue(greet(), "hi world"); assert.sameValue(greet(undefined), "hi world"); assert.sameValue(greet("js"), "hi js");
