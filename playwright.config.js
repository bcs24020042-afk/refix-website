import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  webServer: process.env.REFIX_TEST_URL
    ? undefined
    : {
        command:
          "npm run preview -- --host 127.0.0.1 --port 4198 --strictPort --bypass-lock",
        url: "http://127.0.0.1:4198",
        reuseExistingServer: false,
      },
});
