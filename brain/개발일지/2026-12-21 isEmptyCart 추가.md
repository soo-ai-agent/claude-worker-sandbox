---
tags:
  - devlog
날짜: 2026-12-21
---

# 2026-12-21 isEmptyCart 추가

허브: [[Main]]

- 한 일: `src/cart.js` 에 `isEmptyCart(items)` 를 더했어요.  
  `getItemCount(items) === 0` 으로 항목이 없거나 모든 `quantity` 가 0 이면 `true` 를 돌려줘요.
- 왜: 실행 로그가 모듈별로 남는지 확인하는 작은 작업이에요.  
  `getTotal`, `applyDiscount`, `formatPrice`, `getItemCount` 는 건드리지 않았어요.
- 검증: 루트에서 `npm test` 가 11개 모두 통과했어요.  
  `isEmptyCart` 를 `node -e` 로 직접 실행하는 확인은 승인을 받지 못해 하지 못했어요.  
  테스트는 테스터가 쓰므로 건드리지 않았어요.
