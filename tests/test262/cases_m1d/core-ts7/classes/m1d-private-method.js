/*---
description: Private class method #helper
esid: sec-ecmascript-language-expressions
---*/
class Calc { #double(x) { return x * 2; } run(x) { return this.#double(x) + 1; } } assert.sameValue(new Calc().run(10), 21);
