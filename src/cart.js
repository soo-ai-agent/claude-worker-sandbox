/** quantity 가 0 이상의 정수가 아니면 RangeError 를 던져요. */
function assertValidQuantity(quantity) {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new RangeError(`quantity 는 0 이상의 정수여야 해요: ${quantity}`);
  }
}

/** 장바구니 항목의 합계를 원 단위로 돌려줍니다. 수량이 음수이거나 정수가 아니면 RangeError 를 던져요. */
export function getTotal(items) {
  return items.reduce((sum, item) => {
    assertValidQuantity(item.quantity);
    return sum + item.price * item.quantity;
  }, 0);
}

/** total 에서 percent % 를 뺀 값을 원 단위 정수(내림)로 돌려줍니다. */
export function applyDiscount(total, percent) {
  if (percent < 0 || percent > 100) {
    throw new RangeError(`percent 는 0 이상 100 이하여야 해요: ${percent}`);
  }
  return Math.floor((total * (100 - percent)) / 100);
}

/** 장바구니 항목의 quantity 를 모두 더한 전체 수량을 돌려줍니다. */
export function getItemCount(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

/** 장바구니가 비었는지(항목이 없거나 모든 quantity 가 0) 돌려줍니다. */
export function isEmptyCart(items) {
  return getItemCount(items) === 0;
}

/** 장바구니 항목의 quantity 를 모두 더한 총 수량을 돌려줍니다. 빈 배열이면 0 이에요. */
export function getTotalQuantity(items) {
  return getItemCount(items);
}

/** 배송비를 원 단위로 돌려줍니다. 빈 장바구니이거나 합계가 30000원 이상이면 0 이에요. */
export function getShippingFee(items) {
  if (isEmptyCart(items)) {
    return 0;
  }
  return getTotal(items) < 30000 ? 3000 : 0;
}

/** 장바구니 합계에 배송비를 더한 값을 원 단위로 돌려줍니다. */
export function getTotalWithShipping(items) {
  return getTotal(items) + getShippingFee(items);
}

/** 금액을 "1,234,567원" 꼴로 돌려줍니다. 음수이거나 정수가 아니면 RangeError 를 던져요. */
export function formatPrice(amount) {
  if (!Number.isInteger(amount) || amount < 0) {
    throw new RangeError(`amount 는 0 이상의 정수여야 해요: ${amount}`);
  }
  return `${new Intl.NumberFormat("ko-KR").format(amount + 0)}원`;
}
