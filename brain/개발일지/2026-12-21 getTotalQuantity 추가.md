---
tags:
  - devlog
날짜: 2026-12-21
---

# 2026-12-21 getTotalQuantity 추가

허브: [[Main]]

- 한 일: `src/cart.js` 에 `getTotalQuantity(items)` 를 더했어요.  
  모든 항목의 `quantity` 합을 돌려주고, 빈 배열이면 `0` 이에요.  
  계산이 `getItemCount` 와 같아서 `getItemCount(items)` 를 그대로 돌려줘요.
- 왜: 일꾼 로그가 4단계(준비, 계획, 구현, 올리기)로 나뉘는지 확인하는 작은 작업이에요.  
  기존 함수의 동작은 건드리지 않았어요.
- 검증: 루트에서 `npm test` 가 13개 모두 통과했어요.  
  `node -e` 로 직접 실행하는 확인은 승인을 받지 못해 하지 못했어요.  
  테스트는 테스터가 쓰므로 건드리지 않았어요.
