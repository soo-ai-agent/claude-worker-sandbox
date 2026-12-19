import { test } from "node:test";
import assert from "node:assert/strict";
import { getTotal, applyDiscount } from "../src/cart.js";

test("항목마다 가격과 수량을 곱해 더한다", () => {
  assert.equal(getTotal([{ price: 1000, quantity: 2 }, { price: 500, quantity: 1 }]), 2500);
});

test("2500원에서 10% 를 빼면 2250원이다", () => {
  assert.equal(applyDiscount(2500, 10), 2250);
});

test("999원에서 15% 를 빼면 소수점을 내림해 849원이다", () => {
  assert.equal(applyDiscount(999, 15), 849);
});

test("할인율이 0 미만이거나 100 초과면 RangeError 를 던진다", () => {
  for (const percent of [-1, 101]) {
    assert.throws(() => applyDiscount(1000, percent), RangeError, `percent=${percent}`);
  }
});
