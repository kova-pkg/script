/*---
description: TypeScript satisfies expression stripped
esid: sec-ecmascript-language-expressions
---*/
const palette = { red: "#f00", green: "#0f0" } satisfies Record<string, string>; assert.sameValue(palette.red, "#f00");
