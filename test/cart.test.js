import { test } from "node:test";
import assert from "node:assert/strict";
import { getTotal } from "../src/cart.js";

test("항목마다 가격과 수량을 곱해 더한다", () => {
  assert.equal(getTotal([{ price: 1000, quantity: 2 }, { price: 500, quantity: 1 }]), 2500);
});
