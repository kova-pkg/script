/*---
description: Class methods returning this chain cleanly
esid: sec-ecmascript-language-expressions
---*/
class Builder { constructor() { this.s = ""; } add(x) { this.s += x; return this; } } assert.sameValue(new Builder().add("a").add("b").add("c").s, "abc");
