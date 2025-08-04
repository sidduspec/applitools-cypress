const config = require('../../applitools.config.js');

describe('Compare Pages to Figma Baselines (Dual Mode)', () => {
  const appKey = Cypress.env('APP_KEY') || 'betacare';
  const mode = Cypress.env('TARGET_ENV') || 'compare'; // e.g., uat or dev
  const appConfig = config.getAppConfig(appKey, mode);
  const pages = require(`../fixtures/${appKey}.json`)

  Object.entries(pages || {}).forEach(([pageKey, pageData]) => {
    it(`Visual compare: ${pageKey} (${pageData.auth ? 'Logged-In' : 'Anonymous'})`, () => {
      const width = Math.round(pageData.width) || 1440;
      const height = Math.round(pageData.height) || 900;
      const baselineEnvName = `${pageData.designName}_${pageData.width}`;

      // Reset state depending on auth
      if (pageData.auth) {
        cy.drupalLogin();
      } else {
        cy.clearCookies();
        cy.clearLocalStorage();
      }

      cy.viewport(width, height);
      cy.visit(`${appConfig.baseUrl}${pageData.url}`, { failOnStatusCode: false });
      cy.wait(3000);

      cy.eyesOpen({
        apiKey: config.apiKey,
        appName: appConfig.appName,
        testName: pageData.designName,
        baselineEnvName,
        // batchName: appConfig.batchName,
        matchLevel: 'Strict',
        browser: {
          width,
          height,
          name: "chrome"
        }
      });

      cy.eyesCheckWindow({
        tag: `${pageData.designName} - ${pageData.auth ? 'Logged-In' : 'Anonymous'}`,
        fully: true
      });

      cy.then(() => cy.eyesClose({ throwErr: true }));
    });
  });
});
