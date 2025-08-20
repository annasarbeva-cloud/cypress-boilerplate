describe('specTwo', () => {
  it('2.Does contain 4 questions in the FAQ section from Pricing page', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.get('.framer-1g3amks-container')
    .should('be.visible')
    .click()
    cy.scrollTo(0, 2000)
    cy.get('.framer-cx0lih')
    .should('be.visible')
    cy.get('.faq-question').should('have.length', 4)
  })
})