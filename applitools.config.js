module.exports = {
  apiKey: process.env.APPLITOOLS_API_KEY,
  failCypressOnDiff: true,
  failNewTests: true,
  browsers: process.env.APPLITOOLS_BROWSERS
    ? JSON.parse(process.env.APPLITOOLS_BROWSERS)
    : [
      { width: 1920, height: 1080, name: 'chrome' },
      { width: 1366, height: 768, name: 'firefox' }
    ],
  apps: {
    cart_e: {
      appname: 'cart-e',
      batchName: 'cart-e Figma to UAT',
      compareEnv: 'https://karcircle.test-drreddys.acsitefactory.com/'
    },
    betacare: {
      appName: 'betaCare',
      batchName: 'betaCare - Figma vs UAT',
      compareEnv: 'https://betacare.test-drreddys.acsitefactory.com',
    },
  },
  getAppConfig(appKey, targetEnv = 'compare') {
    const app = this.apps[appKey];
    if (!app) throw new Error(`App config not found for key: ${appKey}`);
    return {
      appName: app.appName,
      batchName: app.batchName,
      baseUrl: targetEnv === 'baseline' ? app.baselineEnv : app.compareEnv
    };
  }

};
