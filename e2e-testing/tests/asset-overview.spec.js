import { expect, test } from "@playwright/test";
import { loginWithEmailAndPin } from "./helpers/login.helper";

test("E2E - View asset overview", async ({ page }) => {
  await loginWithEmailAndPin(page);

  const totalAssets = page.getByText("Total Assets");
  await expect(totalAssets).toBeVisible();
});
