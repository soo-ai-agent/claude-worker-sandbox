import { test } from "node:test";
import assert from "node:assert/strict";
import { getTotal, applyDiscount, formatPrice, getItemCount, isEmptyCart, getTotalQuantity, getShippingFee, getTotalWithShipping, getTax, getTotalWithTax, applyCoupon, getCartMessage, getKindCount, getMostExpensiveItemName, getCheapestItemName, getMostQuantityItemName } from "../src/cart.js";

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

test("1234567 을 넣으면 쉼표를 붙여 1,234,567원을 돌려준다", () => {
  assert.equal(formatPrice(1234567), "1,234,567원");
});

test("0 을 넣으면 0원을 돌려준다", () => {
  assert.equal(formatPrice(0), "0원");
});

test("음수이거나 정수가 아닌 금액은 RangeError 를 던진다", () => {
  for (const amount of [-1, 1.5, NaN]) {
    assert.throws(() => formatPrice(amount), RangeError, `amount=${amount}`);
  }
});

test("음의 0 을 넣으면 부호 없이 0원을 돌려준다", () => {
  assert.equal(formatPrice(-0), "0원");
});

test("빈 장바구니의 전체 수량은 0 이다", () => {
  assert.equal(getItemCount([]), 0);
});

test("수량이 2 와 3 인 항목의 전체 수량은 5 다", () => {
  assert.equal(getItemCount([{ quantity: 2 }, { quantity: 3 }]), 5);
});

test("항목이 없는 장바구니는 비어 있다", () => {
  assert.equal(isEmptyCart([]), true);
});

test("수량이 0 인 항목만 있으면 비어 있고, 수량이 1 이면 비어 있지 않다", () => {
  assert.equal(isEmptyCart([{ quantity: 0 }]), true);
  assert.equal(isEmptyCart([{ quantity: 1 }]), false);
});

test("빈 장바구니의 총 수량은 0 이다", () => {
  assert.equal(getTotalQuantity([]), 0);
});

test("수량이 2 와 3 인 항목의 총 수량은 5 다", () => {
  assert.equal(getTotalQuantity([{ quantity: 2 }, { quantity: 3 }]), 5);
});

test("합계가 29999원이면 배송비는 3000원이다", () => {
  assert.equal(getShippingFee([{ price: 29999, quantity: 1 }]), 3000);
});

test("합계가 정확히 30000원이면 배송비는 0원이다", () => {
  assert.equal(getShippingFee([{ price: 30000, quantity: 1 }]), 0);
});

test("빈 장바구니의 배송비는 0원이다", () => {
  assert.equal(getShippingFee([]), 0);
});

test("배송비를 더한 합계는 상품 합계 2000원에 배송비 3000원을 더한 5000원이다", () => {
  assert.equal(getTotalWithShipping([{ price: 1000, quantity: 2 }]), 5000);
});

test("수량이 음수이거나 정수가 아니면 합계를 내지 않고 RangeError 를 던진다", () => {
  for (const quantity of [-1, 1.5]) {
    assert.throws(() => getTotal([{ price: 1000, quantity }]), RangeError, `quantity=${quantity}`);
  }
});

test("수량이 0 인 항목은 오류 없이 합계 0원이다", () => {
  assert.equal(getTotal([{ price: 1000, quantity: 0 }]), 0);
});

test("세금은 합계에 세율을 곱해 원 단위로 내림한다", () => {
  for (const [total, expected] of [[10000, 1000], [999, 99]]) {
    assert.equal(getTax(total, 0.1), expected, `total=${total}`);
  }
});

test("최종 금액은 상품 합계 999원에 세금 99원만 더한 1098원이다", () => {
  assert.equal(getTotalWithTax([{ price: 333, quantity: 3 }], 0.1), 1098);
});

test("10000원에 3000원 쿠폰을 적용하면 7000원이다", () => {
  assert.equal(applyCoupon(10000, 3000), 7000);
});

test("쿠폰 금액이 합계보다 크면 0원이다", () => {
  assert.equal(applyCoupon(2000, 3000), 0);
});

test("항목이 없거나 수량이 모두 0 이면 장바구니가 비어 있다고 안내한다", () => {
  for (const items of [[], [{ quantity: 0 }, { quantity: 0 }]]) {
    assert.equal(getCartMessage(items), "장바구니가 비어 있어요", JSON.stringify(items));
  }
});

test("수량이 2 와 1 인 항목이 담겨 있으면 상품 3개가 담겨 있다고 안내한다", () => {
  assert.equal(getCartMessage([{ quantity: 2 }, { quantity: 1 }]), "상품 3개가 담겨 있어요");
});

test("수량이 2 와 3 인 항목이 담겨 있으면 상품 종류 수는 수량 합이 아닌 2 다", () => {
  assert.equal(getKindCount([{ quantity: 2 }, { quantity: 3 }]), 2);
});

test("1000원 사과와 3000원 배 중 가장 비싼 항목의 이름은 배다", () => {
  const items = [{ name: "사과", price: 1000, quantity: 1 }, { name: "배", price: 3000, quantity: 2 }];

  assert.equal(getMostExpensiveItemName(items), "배");
});

test("가장 비싼 가격이 같은 항목이 둘이면 먼저 나온 항목의 이름을 돌려준다", () => {
  const items = [{ name: "감", price: 3000, quantity: 1 }, { name: "배", price: 3000, quantity: 1 }];

  assert.equal(getMostExpensiveItemName(items), "감");
});

test("가장 비싼 항목은 수량을 곱한 금액이 아니라 가격으로 고른다", () => {
  const items = [{ name: "사과", price: 1000, quantity: 10 }, { name: "배", price: 3000, quantity: 1 }];

  assert.equal(getMostExpensiveItemName(items), "배");
});

test("빈 장바구니의 가장 비싼 항목 이름은 null 이다", () => {
  assert.equal(getMostExpensiveItemName([]), null);
});

test("1000원 사과와 3000원 배 중 가장 싼 항목의 이름은 사과다", () => {
  const items = [{ name: "사과", price: 1000, quantity: 1 }, { name: "배", price: 3000, quantity: 2 }];

  assert.equal(getCheapestItemName(items), "사과");
});

test("가장 싼 가격이 같은 항목이 뒤쪽에 둘이면 그중 먼저 나온 항목의 이름을 돌려준다", () => {
  const items = [{ name: "배", price: 3000, quantity: 1 }, { name: "감", price: 1000, quantity: 1 }, { name: "귤", price: 1000, quantity: 1 }];

  assert.equal(getCheapestItemName(items), "감");
});

test("가장 싼 항목은 수량을 곱한 금액이 아니라 가격으로 고른다", () => {
  const items = [{ name: "배", price: 3000, quantity: 1 }, { name: "사과", price: 1000, quantity: 10 }];

  assert.equal(getCheapestItemName(items), "사과");
});

test("빈 장바구니의 가장 싼 항목 이름은 null 이다", () => {
  assert.equal(getCheapestItemName([]), null);
});

test("사과 1개와 배 2개 중 가장 많이 담은 항목의 이름은 배다", () => {
  const items = [{ name: "사과", price: 1000, quantity: 1 }, { name: "배", price: 3000, quantity: 2 }];

  assert.equal(getMostQuantityItemName(items), "배");
});

test("가장 많이 담은 항목은 가격이나 금액이 아니라 수량으로 고른다", () => {
  const items = [{ name: "배", price: 3000, quantity: 2 }, { name: "사과", price: 100, quantity: 5 }];

  assert.equal(getMostQuantityItemName(items), "사과");
});

test("가장 많은 수량이 같은 항목이 뒤쪽에 둘이면 그중 먼저 나온 항목의 이름을 돌려준다", () => {
  const items = [{ name: "배", price: 3000, quantity: 1 }, { name: "감", price: 1000, quantity: 2 }, { name: "귤", price: 1000, quantity: 2 }];

  assert.equal(getMostQuantityItemName(items), "감");
});

test("빈 장바구니의 가장 많이 담은 항목 이름은 null 이다", () => {
  assert.equal(getMostQuantityItemName([]), null);
});
