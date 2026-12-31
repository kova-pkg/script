/*---
description: Promise.all resolves immediately to an empty array for empty input
esid: sec-promise.all
features: [Promise]
flags: [async]
---*/
Promise.all([]).then((vals) => {
  assert.compareArray(vals, []);
  $DONE();
}, $DONE);
