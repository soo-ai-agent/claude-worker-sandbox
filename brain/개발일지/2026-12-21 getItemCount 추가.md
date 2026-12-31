---
tags:
  - devlog
날짜: 2026-12-21
---

# 2026-12-21 getItemCount 추가

허브: [[Main]]

- 한 일: `src/cart.js` 에 `getItemCount(items)` 를 더했어요.  
  각 항목의 `quantity` 를 `reduce` 로 더하고, 빈 배열은 `0` 을 돌려줘요.
- 왜: 실행 로그가 모듈별로 남는지 확인하는 작은 작업이에요.  
  `getTotal`, `applyDiscount`, `formatPrice` 는 건드리지 않았어요.
- 검증: 루트에서 `npm test` 가 9개 모두 통과했어요.  
  `getItemCount([])` 와 `getItemCount([{ quantity: 2 }, { quantity: 3 }])` 를 `node -e` 로 직접 실행하는 확인은 승인을 받지 못해 하지 못했어요.  
  테스트는 테스터가 쓰므로 건드리지 않았어요.
