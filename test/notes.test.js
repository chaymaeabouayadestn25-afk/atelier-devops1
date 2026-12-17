const test = require("node:test");
const assert = require("node:assert");
const { moyenne, mention } = require("../src/notes.js");

test("moyenne de [10, 12, 14] = 12", () => {
  assert.strictEqual(moyenne([10, 12, 14]), 12);
});
test("moyenne d'une liste vide = 0", () => {
  assert.strictEqual(moyenne([]), 0);
});
test("moyenne arrondie à 2 décimales", () => {
  assert.strictEqual(moyenne([10, 11, 11]), 10.67);
});
test("mentions", () => {
  assert.strictEqual(mention(17), "Très bien");
  assert.strictEqual(mention(14), "Bien");
  assert.strictEqual(mention(12), "Assez bien");
  assert.strictEqual(mention(10), "Passable");
  assert.strictEqual(mention(9.99), "Non validé");
});
