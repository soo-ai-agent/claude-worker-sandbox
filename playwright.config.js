// 화면 테스트 설정. 테스터가 e2e/ 아래 테스트를 실제 브라우저로 돌리고, 화면 사진을 test-results/ 에 남겨요.
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  outputDir: "test-results",
  use: { baseURL: "http://localhost:4173", screenshot: "on" },
  // ui 폴더의 화면을 띄운 뒤 테스트해요
  webServer: {
    command: "npm --prefix ui ci && npm --prefix ui run dev -- --port 4173 --strictPort",
    url: "http://localhost:4173",
    timeout: 180000,
  },
});
