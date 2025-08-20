describe('specFifteen', () => {
  it('15. Does display a change in the borders color of the email & password fields in the Sign Up window.', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.contains('Sign up')
      .should('be.visible')
      .click()

    cy.get('input[type="submit"][value="Sign Up"]')
    .first()
    .click()

    cy.get('input[type="email"]')
      .should('have.css', 'box-shadow')
     

    cy.get('input[type="text"]')
      .should('have.css', 'box-shadow')
      
  })
})