// Deutsch/English: Einfache E2E-Checks für Login-Seite und API-DOCs

describe('Basic E2E', () => {
  it('loads login page', () => {
    cy.visit('/login');
    cy.contains('Anmeldung');
  });

  it('loads api docs', () => {
    cy.visit('/api-docs');
    cy.contains('ISO-Check API Dokumentation');
  });
});



