---
tags:
  - adr
상태: 채택
날짜: "2026-12-19"
---

# ADR-002 UI 의존성은 ui 폴더에만 둔다

허브: [[Main]]

## 상태

채택

## 맥락

`CLAUDE.md` 는 외부 의존성을 더하지 않고 Node 내장 모듈만 쓰도록 정해요.  
장바구니 웹 UI 는 React 와 Vite 가 필요해서 이 규칙과 부딪혀요.

## 결정

- React, Vite 같은 UI 의존성은 `ui/package.json` 에만 둬요.
- 루트 `package.json` 과 `src/`, `test/` 는 계속 Node 내장 모듈만 써요.
- `ui/` 는 `../../src/cart.js` 를 그대로 import 해서 계산 로직을 복사하지 않아요.

## 결과

- 루트 `npm test` 는 UI 의존성 없이 실행돼요.  
  `ui/node_modules` 는 `ui/.gitignore` 로 제외해요.
- UI 는 `cd ui && npm ci` 로 따로 설치해요.
- `CLAUDE.md` 에 이 예외를 적는 일은 사람이 해야 해요.  
  이 작업에서는 고치지 않았어요.
- 연결: [[2026-12-19 장바구니 UI 뼈대]]
