/*---
description: Interfaces and type aliases are erased without altering runtime values
esid: sec-ecmascript-language-source-code
features: [typescript-strip]
flags: []
---*/
interface User { name: string; age: number; }
type Pair<A, B> = { first: A; second: B };
const u: User = { name: "ada", age: 36 };
const p: Pair<string, number> = { first: u.name, second: u.age };
assert.sameValue(p.first + ":" + p.second, "ada:36");
