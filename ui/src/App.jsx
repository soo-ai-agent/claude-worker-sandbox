import { useState } from "react";
import { formatPrice, getCartMessage, getKindCount, getTotal,getTotalQuantity } from "../../src/cart.js";

const SAMPLE_ITEMS = [
  { name: "사과", price: 1000, quantity: 2 },
  { name: "우유", price: 1234, quantity: 1 },
];

export default function App() {
  const [items, setItems] = useState(SAMPLE_ITEMS);

  return (
    <main>
      <h1>장바구니</h1>
      <p>합계: {formatPrice(getTotal(items))}</p>
      <hr />
      <p>담긴 상품: {getTotalQuantity(items)}개</p>
      <p><strong>{getCartMessage(items)}</strong></p>
      <p>상품 종류 {getKindCount(items)}가지</p>
      <button type="button" onClick={() => setItems([])}>
        장바구니 비우기
      </button>
    </main>
  );
}
