const config = require('../../applitools.config.js');
const pages = require('../fixtures/tcpud.json');
const batchId = new Date().toISOString();

describe('Live → UAT Visual Regression', () => {
  const appKey = Cypress.env('APP_KEY') || 'betacare';
  const mode = Cypress.env('TARGET_ENV') || 'compare'; // 'baseline' or 'compare'
  const appConfig = config.getAppConfig(appKey, mode);

  Object.entries(pages || {}).forEach(([pageKey, pageData]) => {
    it(`Visual compare: ${pageKey} (${pageData.auth ? 'Logged-In' : 'Anonymous'})`, () => {
      const width = Math.round(pageData.width) || 1440;
      const height = Math.round(pageData.height) || 900;

      if (pageData.auth) {
        cy.uiLogin();
      } else {
        cy.clearCookies();
        cy.clearLocalStorage();
      }

      cy.viewport(width, height);
      cy.visit(`${appConfig.baseUrl}${pageData.url}`, { failOnStatusCode: false });
      cy.wait(3000);

      cy.get('body').then(($body) => {
        if ($body.text().includes('Verify you are human')) {
          throw new Error(`Blocked by Cloudflare at ${appConfig.baseUrl}${pageData.url}`);
        }
      });
      cy.eyesOpen({
        apiKey: config.apiKey,
        appName: appConfig.appName,
        testName: pageData.designName,
        batchName: appConfig.batchName,
        batchId: batchId,
        matchLevel: 'Strict',
        branchName: mode,
        parentBranchName: 'baseline',
        browser: config.browsers
      });

      cy.eyesCheckWindow({
        tag: `${pageData.designName} - ${pageData.auth ? 'Logged-In' : 'Anonymous'}`,
        fully: true
      });

      cy.eyesClose();
    });
  });
});
