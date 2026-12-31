/*---
description: Private class field #secret
esid: sec-ecmascript-language-expressions
---*/
class Vault { #secret; constructor(s) { this.#secret = s; } read() { return this.#secret; } } assert.sameValue(new Vault(42).read(), 42);
