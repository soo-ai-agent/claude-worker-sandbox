import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const UI_SRC = new URL("../ui/src/", import.meta.url).pathname;

test("ui/src 는 getTotal, applyDiscount, formatPrice 를 다시 구현하지 않고 src/cart.js 에서 import 한다", () => {
  const redefinition = /(function\s+|(const|let|var)\s+)(getTotal|applyDiscount|formatPrice)\b/;
  for (const file of readdirSync(UI_SRC).filter((name) => /\.jsx?$/.test(name))) {
    const source = readFileSync(join(UI_SRC, file), "utf8");
    assert.doesNotMatch(source, redefinition, file);
  }
  const app = readFileSync(join(UI_SRC, "App.jsx"), "utf8");
  assert.match(app, /from\s+"\.\.\/\.\.\/src\/cart\.js"/);
});
