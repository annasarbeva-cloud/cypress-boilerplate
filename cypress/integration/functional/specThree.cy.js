describe('specThree', () => {
  it('3.Does display visit button on each card in the Many types of components to customize section', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.scrollTo(0, 1500)
    cy.get('.components-container')
    .find('.visit-button')
    .contains('Visit')
    .should('be.visible')
    })
  })
