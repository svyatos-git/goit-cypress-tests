const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        setupNodeEvents(on, config) {
            // implement node event listeners here
        },
        video: true, // Enable video recording
        videoUploadOnPasses: false,
        defaultCommandTimeout: 4000,
        baseUrl: "https://goit.global", // Your base URL
        chromeWebSecurity: false,
        userAgent: "MyCypressTestBrowser/1.0", // Your custom User-Agent string for browser requests
    },
});
