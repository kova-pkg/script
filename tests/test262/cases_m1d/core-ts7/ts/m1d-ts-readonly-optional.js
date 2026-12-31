/*---
description: TypeScript readonly and optional object properties
esid: sec-ecmascript-language-expressions
---*/
interface Cfg { readonly host: string; port?: number; } const c: Cfg = { host: "localhost" }; assert.sameValue(c.host, "localhost"); assert.sameValue(c.port, undefined);
