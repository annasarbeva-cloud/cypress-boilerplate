describe('specNine', () => {
  it('9.Does contain 4 feedbacks from students in the Pricing page', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.get('.framer-1g3amks-container')
    .should('be.visible')
    .click();
    cy.url()
      .should('include', '/pricing');
    cy.contains('How students learned from our courses').scrollIntoView();
    cy.get('.framer-1ow3oq1')
    .should('have.length', 4)
  })
})