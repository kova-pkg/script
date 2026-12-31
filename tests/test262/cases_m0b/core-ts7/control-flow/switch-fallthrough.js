/*---
description: switch performs strict equality matching and falls through without break
esid: sec-switch-statement
features: [control-flow]
flags: []
---*/
function evalSwitch(v) {
  const out = [];
  switch (v) {
    case "1":
      out.push("str1");
      break;
    case 1:
      out.push("num1");
    case 2:
      out.push("num2");
      break;
    default:
      out.push("default");
  }
  return out;
}
assert.compareArray(evalSwitch("1"), ["str1"]);
assert.compareArray(evalSwitch(1), ["num1", "num2"]);
assert.compareArray(evalSwitch(2), ["num2"]);
assert.compareArray(evalSwitch(3), ["default"]);
