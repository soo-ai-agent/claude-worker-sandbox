
## 완료 기준별 결과
- `getTotalQuantity([])` 는 `0`: "빈 장바구니의 총 수량은 0 이다", 통과
- `getTotalQuantity([{ quantity: 2 }, { quantity: 3 }])` 는 `5`: "수량이 2 와 3 인 항목의 총 수량은 5 다", 통과
- 루트에서 `npm test` 통과: 통과 (15개 모두 성공, 종료 코드 0)

## 쓴 테스트
- `test/cart.test.js` 에 테스트 2개를 더했고 import 에 `getTotalQuantity` 를 추가했어요.
  - "빈 장바구니의 총 수량은 0 이다"
  - "수량이 2 와 3 인 항목의 총 수량은 5 다"
- 커밋 `bfbc7dd` `test:getTotalQuantity 완료 기준 테스트 추가`
- 제품 코드는 고치지 않았어요.

## 실행한 명령과 결과
- `npm test` (`node --test`): tests 15, pass 15, fail 0.
  - 새 테스트 2개와 기존 테스트 13개(`ui-cart-reuse.test.js` 포함)가 모두 통과했어요.
- 타입 검사 명령은 없어요 (JavaScript).
- 첫 시도에서 heredoc 과 `sed` 를 쓴 명령이 파서 오류로 실행되지 않았어요. 이 때문에 편집은 Edit 도구로 다시 했고, 테스트는 `npm test` 를 단독으로 돌려 확인했어요.

## 실패 원인
없음