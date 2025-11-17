describe('Navigation and Routing', () => {
  describe('Homepage / Catalog Route', () => {
    it('should navigate to catalog page on root path', () => {
      cy.visit('/')

      // Verify we're on the catalog page
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })

    it('should display navigation bar on catalog page', () => {
      cy.visit('/')

      // Verify navbar exists
      cy.get('nav').should('exist')
    })
  })

  describe('Product Creation Route', () => {
    it('should navigate to product creation page', () => {
      cy.visit('/admin/products/new')

      // Verify we're on the product creation page
      cy.url().should('include', '/admin/products/new')
      cy.contains('h2', 'Informació del producte').should('be.visible')
    })

    it('should have a back button on product creation page', () => {
      cy.visit('/admin/products/new')

      // Verify back button exists in navbar
      cy.get('nav').find('button').first().should('exist')
    })
  })

  describe('Navigation Flow', () => {
    it('should navigate from catalog to product creation', () => {
      // Start on catalog
      cy.visit('/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')

      // Click "Afegir producte" button
      cy.contains('button', 'Afegir producte').click()

      // Verify navigation to product creation
      cy.url().should('include', '/admin/products/new')
      cy.contains('h2', 'Informació del producte').should('be.visible')
    })

    it('should navigate back from product creation to catalog', () => {
      // Start on product creation page
      cy.visit('/admin/products/new')
      cy.contains('h2', 'Informació del producte').should('be.visible')

      // Click back button
      cy.get('nav').find('button').first().click()

      // Verify navigation to catalog
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })

    it('should navigate back using cancel button', () => {
      cy.visit('/admin/products/new')

      // Click Cancel button
      cy.contains('button', 'Cancel·lar').click()

      // Verify navigation to catalog
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })
  })

  describe('Browser Navigation', () => {
    it('should handle browser back button correctly', () => {
      // Navigate to catalog
      cy.visit('/')

      // Navigate to product creation
      cy.contains('button', 'Afegir producte').click()
      cy.url().should('include', '/admin/products/new')

      // Use browser back button
      cy.go('back')

      // Should be back on catalog
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })

    it('should handle browser forward button correctly', () => {
      // Navigate through pages
      cy.visit('/')
      cy.contains('button', 'Afegir producte').click()
      cy.go('back')

      // Use browser forward button
      cy.go('forward')

      // Should be on product creation page
      cy.url().should('include', '/admin/products/new')
      cy.contains('h2', 'Informació del producte').should('be.visible')
    })
  })

  describe('Direct URL Access', () => {
    it('should access catalog page directly via URL', () => {
      cy.visit('/')

      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })

    it('should access product creation page directly via URL', () => {
      cy.visit('/admin/products/new')

      cy.contains('h2', 'Informació del producte').should('be.visible')
    })
  })

  describe('Route Persistence', () => {
    it('should maintain route after page reload on catalog', () => {
      cy.visit('/')

      // Reload the page
      cy.reload()

      // Should still be on catalog
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })

    it('should maintain route after page reload on product creation', () => {
      cy.visit('/admin/products/new')

      // Reload the page
      cy.reload()

      // Should still be on product creation
      cy.url().should('include', '/admin/products/new')
      cy.contains('h2', 'Informació del producte').should('be.visible')
    })
  })

  describe('Navigation State', () => {
    it('should clear form state when navigating away and back', () => {
      cy.interceptOrchestrator()
      cy.visit('/admin/products/new')

      // Fill some fields
      cy.get('#name').type('Test Product')
      cy.get('#brand').type('Test Brand')

      // Navigate away
      cy.get('nav').find('button').first().click()

      // Navigate back
      cy.contains('button', 'Afegir producte').click()

      // Fields should be empty (new component instance)
      cy.get('#name').should('have.value', '')
      cy.get('#brand').should('have.value', '')
    })
  })
})
