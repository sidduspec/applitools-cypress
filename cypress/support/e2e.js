// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

import '@applitools/eyes-cypress/commands'


// Import commands.js using ES2015 syntax:
import './commands'

if (!String.prototype.replaceAll) {
  String.prototype.replaceAll = function (search, replacement) {
    return this.split(search).join(replacement);
  };
}

Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('loadjs is not defined')) {
    return false; // ignore this specific error
  }
});

if (!String.prototype.replaceAll) {
  String.prototype.replaceAll = function (search, replacement) {
    return this.split(search).join(replacement);
  };
}

// Cypress.on('window:before:load', (win) => {
//   cy.stub(win.console, 'error').as('consoleError');
// });