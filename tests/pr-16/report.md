
## 완료 기준별 결과
- `applyCoupon(10000, 3000)` 은 `7000`: 「10000원에 3000원 쿠폰을 적용하면 7000원이다」 통과
- `applyCoupon(2000, 3000)` 은 `0`: 「쿠폰 금액이 합계보다 크면 0원이다」 통과
- 루트에서 `npm test` 통과: `npm test` 실행으로 확인, 통과

## 쓴 테스트
`test/cart.test.js` 에 위 테스트 2개를 더하고 import 에 `applyCoupon` 을 추가했어요. 커밋은 `722afb1` `test:applyCoupon 정액 쿠폰 적용 테스트 추가` 예요.

## 실행한 명령과 결과
- `npm test`: 21개 모두 통과, 실패 0개예요. 영향 범위의 `test/cart.test.js` 도 여기에 포함돼요.
- 타입 검사: 이 저장소는 JavaScript 라서 명령이 없어요.

## 실패 원인
없음