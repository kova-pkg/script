/*---
description: Object.freeze is shallow
esid: sec-ecmascript-language-expressions
---*/
const o = Object.freeze({ inner: { n: 1 } }); o.inner.n = 2; assert.sameValue(o.inner.n, 2);
