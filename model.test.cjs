const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("0-9 Intro\n14-28 Ink\n22-35 Close-up", 45).used, 23));
test("adjacent clips fit", () => assert.equal(calculate("0-5 A\n5-7 B", 7).used, 7));
test("reserve the ending", () => assert.equal(calculate("0-20 A\n21-29 B", 20, true).used, 8));
test("empty notes", () => assert.equal(calculate("", 20, true).selected, 0));
test("invalid timeline", () => assert.throws(() => calculate("4-2 A", 20)));
