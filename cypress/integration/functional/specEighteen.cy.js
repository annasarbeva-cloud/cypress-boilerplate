describe('specEighteen', () => {
  it('18. Does redirect to Framer website when clicking on the Made in Framer button', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.get('.framer-n0ccwk')
      .should('be.visible')
      .click()
    
  })
})