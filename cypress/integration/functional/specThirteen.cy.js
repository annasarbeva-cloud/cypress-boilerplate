describe('specThirteen', () => {
  it('13. Does display cursor when clicking in the e-mail field in the Subscribe to Our Newsletter section', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.scrollTo('bottom')  
    cy.get('input.framer-mailchimp-input')
      .last()
      .click()
      .should('be.focused')
      })
  })