const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 60000,
  use: {
    channel: "chrome",
    headless: false,
    launchOptions: {
      slowMo: 300,
    },
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },
});