describe('specSix', () => {
  it('6.Does display the Updates page after clicking the Update button', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.contains('Updates')
    .click();
    cy.url()
    .should('include', '/updates');
    cy.contains('Updates')
    .should('be.visible')
  })
})