describe('specSeventeen', () => {
  it('17. Does display the pricing plans vertically in the Pricing page on mobile', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.viewport('iphone-8')
    cy.contains('Pricing').click();
    cy.url().should('include', '/pricing');
    cy.get('.pricing-container')
    cy.get('.framer-56v206-container')
      .first()
      .should('be.visible')
    cy.get('.framer-zfu15m-container')
      .scrollIntoView()
      .should('be.visible')
    cy.get('.framer-1pr750r-container')
      .scrollIntoView()
      .last()
      .should('be.visible')
  })
})