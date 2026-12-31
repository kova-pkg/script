/*---
description: Function composition higher-order helper
esid: sec-ecmascript-language-expressions
---*/
const compose = (f, g) => x => f(g(x)); const h = compose(x => x + 1, x => x * 2); assert.sameValue(h(5), 11);
