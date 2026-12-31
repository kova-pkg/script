/*---
description: Subclass inherits static methods
esid: sec-ecmascript-language-expressions
---*/
class A { static id() { return "A"; } } class B extends A {} assert.sameValue(B.id(), "A");
