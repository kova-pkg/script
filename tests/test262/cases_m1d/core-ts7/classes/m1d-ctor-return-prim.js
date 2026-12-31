/*---
description: Constructor returning primitive keeps this
esid: sec-ecmascript-language-expressions
---*/
class Normal { constructor() { this.x = 7; return 42; } } assert.sameValue(new Normal().x, 7);
