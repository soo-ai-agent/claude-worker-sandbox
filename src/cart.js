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

/** total 에서 정액 쿠폰 amount 를 뺀 값을 원 단위로 돌려줍니다. 0 아래로는 내려가지 않아요. */
export function applyCoupon(total, amount) {
  return Math.max(total - amount, 0);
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

/** 장바구니에 담긴 상품의 종류 수(항목 수)를 돌려줍니다. 빈 배열이면 0 이에요. */
export function getKindCount(items) {
  return items.length;
}

/** 가장 비싼 항목의 이름을 돌려줍니다. 값이 같으면 먼저 나온 항목이고, 빈 배열이면 null 이에요. */
export function getMostExpensiveItemName(items) {
  if (items.length === 0) {
    return null;
  }
  return items.reduce((mostExpensive, item) => (item.price > mostExpensive.price ? item : mostExpensive)).name;
}

/** 가장 싼 항목의 이름을 돌려줍니다. 값이 같으면 먼저 나온 항목이고, 빈 배열이면 null 이에요. */
export function getCheapestItemName(items) {
  if (items.length === 0) {
    return null;
  }
  return items.reduce((cheapest, item) => (item.price < cheapest.price ? item : cheapest)).name;
}

/** quantity 가 가장 큰 항목의 이름을 돌려줍니다. 수량이 같으면 먼저 나온 항목이고, 빈 배열이면 null 이에요. */
export function getMostQuantityItemName(items) {
  if (items.length === 0) {
    return null;
  }
  return items.reduce((mostQuantity, item) => (item.quantity > mostQuantity.quantity ? item : mostQuantity)).name;
}

/** 장바구니 상태를 알려 주는 한 줄 안내 문구를 돌려줍니다. 개수는 quantity 의 합이에요. */
export function getCartMessage(items) {
  if (isEmptyCart(items)) {
    return "장바구니가 비어 있어요";
  }
  return `상품 ${getItemCount(items)}개가 담겨 있어요`;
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

/** total 에 세율 rate 를 곱한 세금을 원 단위(내림)로 돌려줍니다. */
export function getTax(total, rate) {
  return Math.floor(total * rate);
}

/** 장바구니 합계에 세금을 더한 최종 금액을 원 단위로 돌려줍니다. */
export function getTotalWithTax(items, rate) {
  const total = getTotal(items);
  return total + getTax(total, rate);
}

/** 금액을 "1,234,567원" 꼴로 돌려줍니다. 음수이거나 정수가 아니면 RangeError 를 던져요. */
export function formatPrice(amount) {
  if (!Number.isInteger(amount) || amount < 0) {
    throw new RangeError(`amount 는 0 이상의 정수여야 해요: ${amount}`);
  }
  return `${new Intl.NumberFormat("ko-KR").format(amount + 0)}원`;
}
