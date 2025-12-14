import { expect } from "@playwright/test";

export async function loginWithEmailAndPin(page) {
  await page.goto("https://dev-starwallet.starlabs.web.id/auth/login", {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  const emailInput = page.locator('input[type="email"]');
  await expect(emailInput).toBeVisible();
  await emailInput.fill("robertwilliamt11@gmail.com");

  const loginBtn = page.locator(".btn-login");
  await expect(loginBtn).toBeEnabled();
  await loginBtn.click();

  for (const digit of ["1", "2", "3", "4", "5", "6"]) {
    const pinBtn = page.locator(".btn-number", { hasText: digit });
    await expect(pinBtn).toBeVisible();
    await pinBtn.click();
  }

  await expect(page).toHaveURL(/\/tabs\/wallet$/, { timeout: 15000 });
}
