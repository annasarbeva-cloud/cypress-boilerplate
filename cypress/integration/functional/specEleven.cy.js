describe('specEleven', () => {
  it('11. Does display Download button in the Multiple pages with unique content section ', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.contains('Multiple pages with unique content').scrollIntoView()
    cy.get('.framer-wGhh3 .framer-kd1tz6, .framer-wGhh3 .framer-1d1bvmn')
    .contains('Download')
    .should('be.visible')
  })
})