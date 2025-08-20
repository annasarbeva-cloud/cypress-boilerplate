describe('specFour', () => {
  it('4.Does Sign up button color as rgb(255,82,79)', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.scrollTo('bottom')
    cy.get('input[type="submit"][value="Sign Up"]')
    .should('have.css', 'background-color', 'rgb(255, 82, 79)')
  })
})