import { expect, test } from "@playwright/test";
import { loginWithEmailAndPin } from "./helpers/login.helper";

test("E2E - Login with valid email and PIN", async ({ page }) => {
  await loginWithEmailAndPin(page);

  await expect(page.locator("text=Total Assets")).toBeVisible();
});
