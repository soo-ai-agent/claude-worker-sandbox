import { test, expect } from "@playwright/test";

test("장바구니 화면에 제목과 합계가 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "장바구니" })).toBeVisible();
  await expect(page.getByText("합계: 3,234원")).toBeVisible();
});

test("장바구니 화면에 담긴 상품의 전체 수량이 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("담긴 상품: 3개")).toBeVisible();
});

test("장바구니 화면에 담긴 상품 개수를 알려 주는 안내 문구가 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("상품 3개가 담겨 있어요")).toBeVisible();
});

test("장바구니 화면에 상품 종류 수가 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("상품 종류 2가지")).toBeVisible();
});

test("장바구니 비우기 버튼을 누르면 합계가 0원이 되고 빈 장바구니 안내 문구가 보인다", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "장바구니 비우기" }).click();

  await expect(page.getByText("합계: 0원")).toBeVisible();
  await expect(page.getByText("장바구니가 비어 있어요")).toBeVisible();
});

test("장바구니 화면에 배송비가 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("배송비: 3,000원")).toBeVisible();
});

test("장바구니 화면에 배송비를 더한 금액이 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("배송비 포함 금액: 6,234원")).toBeVisible();
});

test("장바구니를 비우면 배송비와 배송비 포함 금액이 0원이 된다", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "장바구니 비우기" }).click();

  await expect(page.getByText("배송비: 0원")).toBeVisible();
  await expect(page.getByText("배송비 포함 금액: 0원")).toBeVisible();
});
