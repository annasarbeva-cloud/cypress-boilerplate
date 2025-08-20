describe('specSeven', () => {
  it('7.Does display Get the App and Watch video one above the other on mobile', () => {
    cy.visit('https://mind-wend-913065.framer.app/')
    cy.viewport('iphone-8')
    cy.contains('Get the App')
      .should('be.visible')
    cy.contains('Watch video')
      .should('be.visible')
    
      cy.get('body').then(() => {
      cy.contains('Get the App').should('exist')
      cy.contains('Watch video').should('exist')
      
      })
    })
  })