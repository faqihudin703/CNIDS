const test = require("node:test");
const assert = require("node:assert/strict");
const { searchTokens, tokenSearch } = require("../src/utils/search");

test("searchTokens memecah kata, abaikan spasi berlebih", () => {
  assert.deepEqual(searchTokens("  RG-RAP2260   lantai 2 "), ["RG-RAP2260", "lantai", "2"]);
  assert.deepEqual(searchTokens(""), []);
});

test("tokenSearch: tiap kata menjadi satu kelompok OR (AND antar kata)", () => {
  const w = tokenSearch("model lokasi", (t) => [{ model: { contains: t } }, { building: { name: { contains: t } } }]);
  assert.equal(w.length, 2);
  assert.deepEqual(w[1], { OR: [{ model: { contains: "lokasi" } }, { building: { name: { contains: "lokasi" } } }] });
});

test("tokenSearch: pencarian kosong tidak menambah filter", () => {
  assert.deepEqual(tokenSearch("   ", () => []), []);
});
