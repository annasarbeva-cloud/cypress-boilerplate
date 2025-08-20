describe('specFive', () => {
  it('5.Does blur the background after clicking Get the app button', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.contains('Get the App')
    .click()
    cy.get('.framer-vrqh0x')
      .and('have.css', 'backdrop-filter')
      .and('include', 'blur')
  })
})