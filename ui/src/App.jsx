import { formatPrice, getCartMessage, getKindCount, getTotal,getTotalQuantity } from "../../src/cart.js";

const SAMPLE_ITEMS = [
  { name: "사과", price: 1000, quantity: 2 },
  { name: "우유", price: 1234, quantity: 1 },
];

export default function App() {
  return (
    <main>
      <h1>장바구니</h1>
      <p>합계: {formatPrice(getTotal(SAMPLE_ITEMS))}</p>
      <hr />
      <p>담긴 상품: {getTotalQuantity(SAMPLE_ITEMS)}개</p>
      <p><strong>{getCartMessage(SAMPLE_ITEMS)}</strong></p>
      <p>상품 종류 {getKindCount(SAMPLE_ITEMS)}가지</p>
    </main>
  );
}
