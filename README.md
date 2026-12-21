# claude-worker-sandbox

[claude-issue-worker](https://github.com/soo-ai-agent/claude-issue-worker) 엔진이 실제로 이슈를 PR 로 만드는지 확인하는 테스트용 작업 저장소예요.

- 코드: `src/`, 테스트: `test/` (`npm test`)
- 대시보드: https://soo-ai-agent.github.io/claude-worker-sandbox/

## 함수 목록

- `isEmpty(items)`: `src/cart.js` 에서 `items` 에 항목이 하나도 없으면 `true` 를 돌려줘요.

## UI 실행

`ui/` 에 장바구니 화면(React, Vite)이 있어요.  
화면은 `src/cart.js` 의 `getTotal` 과 `formatPrice` 를 그대로 불러 써요.

```bash
cd ui
npm ci
npm run dev
```

UI 의존성은 `ui/package.json` 에만 있어서 루트 `npm test` 와 따로 설치해요.
