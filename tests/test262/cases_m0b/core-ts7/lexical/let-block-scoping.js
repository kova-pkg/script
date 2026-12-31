/*---
description: let declarations are scoped strictly to their enclosing block
esid: sec-let-and-const-declarations
features: [let]
flags: []
---*/
let x = "outer";
{
  let x = "inner";
  assert.sameValue(x, "inner");
  {
    let x = "deep";
    assert.sameValue(x, "deep");
  }
  assert.sameValue(x, "inner");
}
assert.sameValue(x, "outer");
