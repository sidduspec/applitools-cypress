const { defineConfig } = require("cypress");
const eyesPlugin = require('@applitools/eyes-cypress');
require('dotenv').config();

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://betacare.test-drreddys.acsitefactory.com/",
    specPattern: ["cypress/e2e/**/*.js"],
    supportFile: "cypress/support/e2e.js",
    fixturesFolder: "cypress/fixtures",
    failOnStatusCode: false,
    env:{
    USERNAME: "prasannaskumar95@gmail.com",
    PASSWORD: "Welcome@1234",
    },

    setupNodeEvents(on, config) {
      eyesPlugin(on, config); // <- IMPORTANT: attach Applitools plugin
      config.env.APPLITOOLS_API_KEY = process.env.APPLITOOLS_API_KEY;
      config.env.APP_KEY=process.env.APP_KEY;
      config.env.TARGET_ENV=process.env.TARGET_ENV

      return config;
    },
  }
});


require('@applitools/eyes-cypress')(module);
