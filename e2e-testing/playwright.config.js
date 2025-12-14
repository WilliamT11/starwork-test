import { defineConfig } from "@playwright/test";

export default defineConfig({
  use: {
    baseURL: "https://dev-starwallet.starlabs.web.id",
    headless: false,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
});
