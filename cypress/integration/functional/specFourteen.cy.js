describe('specFourteen', () => {
  it('14. Does display a change in the borders color of the email field in the Subscribe to Our Newsletter section', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.scrollTo('bottom')
    cy.get('input[type="submit"][value="Sign Up"]')
      .last()
      .click()
      
     cy.get('input.framer-mailchimp-input')
      .last()
      .should('have.css', 'box-shadow')
    
  })
})