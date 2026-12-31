/*---
description: Calling resolve or reject multiple times from Promise.withResolvers only settles once
esid: sec-promise.withresolvers
features: [promise-with-resolvers]
flags: [async]
---*/
const { promise, resolve, reject } = Promise.withResolvers();
resolve("first");
resolve("second");
reject("ignored");
promise.then((v) => {
  assert.sameValue(v, "first");
  $DONE();
}, $DONE);
