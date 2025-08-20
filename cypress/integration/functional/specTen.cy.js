describe('specTen', () => {
  it('10. Does display Learn More button color as rgba (0,0,0,0) in the Many types of components to customize section', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.contains('Many types of components to customize').scrollIntoView();
    cy.get('.framer-kd1tz6')
    .contains('learn more')
    .should('have.css', 'background-color', 'rgba(0, 0, 0, 0)')
  })
})