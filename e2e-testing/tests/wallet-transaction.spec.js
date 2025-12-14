import { test } from "@playwright/test";
import { loginWithEmailAndPin } from "./helpers/login.helper";

test("E2E - View wallet transaction history", async ({ page }) => {
  await loginWithEmailAndPin(page);

  await page.click('ion-label:has-text("More")');
  await page.waitForTimeout(3000);

  await page.locator("h5", { hasText: "History" }).click();

  await expect(page.getByText("History Transaction")).toBeVisible();
});
