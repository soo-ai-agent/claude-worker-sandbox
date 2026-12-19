/** 장바구니 항목의 합계를 원 단위로 돌려줍니다. */
export function getTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/** total 에서 percent % 를 뺀 값을 원 단위 정수(내림)로 돌려줍니다. */
export function applyDiscount(total, percent) {
  if (percent < 0 || percent > 100) {
    throw new RangeError(`percent 는 0 이상 100 이하여야 해요: ${percent}`);
  }
  return Math.floor((total * (100 - percent)) / 100);
}
