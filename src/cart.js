/** 장바구니 항목의 합계를 원 단위로 돌려줍니다. */
export function getTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
