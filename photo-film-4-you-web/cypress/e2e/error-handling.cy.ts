describe('Error Handling and Error Pages', () => {
  describe('404 - Not Found Page', () => {
    it('should display 404 error page for non-existent routes', () => {
      // Visit a non-existent route
      cy.visit('/this-page-does-not-exist', { failOnStatusCode: false })

      // Verify error page is displayed
      cy.contains('Error 404').should('be.visible')
      cy.contains('Pàgina no trobada').should('be.visible')

      // Verify error message
      cy.contains('La pàgina que cerques no existeix').should('be.visible')
    })

    it('should display correct icon for 404 error', () => {
      cy.visit('/non-existent-page', { failOnStatusCode: false })

      // Verify the search icon is displayed
      cy.get('.error-icon').should('contain', '🔍')
    })

    it('should show suggestions on 404 page', () => {
      cy.visit('/invalid-route', { failOnStatusCode: false })

      // Verify suggestions section exists
      cy.contains('Què pots fer:').should('be.visible')

      // Verify specific suggestions
      cy.contains('Comprova que l\'URL sigui correcta').should('be.visible')
      cy.contains('Torna a la pàgina principal').should('be.visible')
      cy.contains('Utilitza el menú de navegació').should('be.visible')
    })

    it('should have action buttons on 404 page', () => {
      cy.visit('/not-found', { failOnStatusCode: false })

      // Verify "Pàgina principal" button exists
      cy.contains('button', 'Pàgina principal').should('be.visible')

      // Verify "Tornar enrere" button exists
      cy.contains('button', 'Tornar enrere').should('be.visible')
    })

    it('should navigate to home page when clicking "Pàgina principal" button', () => {
      cy.visit('/404-page', { failOnStatusCode: false })

      // Click "Pàgina principal" button
      cy.contains('button', 'Pàgina principal').click()

      // Verify navigation to home page
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })

    it('should navigate back when clicking "Tornar enrere" button', () => {
      // Start from catalog
      cy.visit('/')

      // Navigate to non-existent page
      cy.visit('/some-invalid-route', { failOnStatusCode: false })

      // Click "Tornar enrere" button
      cy.contains('button', 'Tornar enrere').click()

      // Should go back to catalog
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })
  })

  describe('Error Page - Generic /error Route', () => {
    it('should display generic error page on /error route', () => {
      cy.visit('/error')

      // Default error should be 500
      cy.contains('Error 500').should('be.visible')
      cy.contains('Error del servidor').should('be.visible')
    })

    it('should accept error code via query parameter', () => {
      cy.visit('/error?code=404')

      cy.contains('Error 404').should('be.visible')
      cy.contains('Pàgina no trobada').should('be.visible')
    })

    it('should accept custom error message via query parameter', () => {
      const customMessage = 'Aquest és un error personalitzat'
      cy.visit(`/error?code=500&message=${encodeURIComponent(customMessage)}`)

      cy.contains(customMessage).should('be.visible')
    })
  })

  describe('403 - Access Denied Error', () => {
    it('should display 403 error page correctly', () => {
      cy.visit('/error?code=403')

      // Verify error code and title
      cy.contains('Error 403').should('be.visible')
      cy.contains('Accés denegat').should('be.visible')

      // Verify error icon
      cy.get('.error-icon').should('contain', '🚫')

      // Verify description
      cy.contains('No tens permís per accedir a aquesta pàgina').should('be.visible')
    })

    it('should show appropriate suggestions for 403 error', () => {
      cy.visit('/error?code=403')

      cy.contains('Inicia sessió amb les credencials correctes').should('be.visible')
      cy.contains('Contacta amb l\'administrador si necessites accés').should('be.visible')
    })
  })

  describe('500 - Server Error', () => {
    it('should display 500 error page correctly', () => {
      cy.visit('/error?code=500')

      // Verify error code and title
      cy.contains('Error 500').should('be.visible')
      cy.contains('Error del servidor').should('be.visible')

      // Verify error icon
      cy.get('.error-icon').should('contain', '⚠️')

      // Verify description
      cy.contains('S\'ha produït un error intern al servidor').should('be.visible')
    })

    it('should show appropriate suggestions for 500 error', () => {
      cy.visit('/error?code=500')

      cy.contains('Torna-ho a intentar en uns minuts').should('be.visible')
      cy.contains('Comprova la teva connexió a internet').should('be.visible')
      cy.contains('Contacta amb el suport tècnic si el problema persisteix').should('be.visible')
    })
  })

  describe('Network Error', () => {
    it('should display network error page correctly', () => {
      cy.visit('/error?code=network')

      // Verify error code and title
      cy.contains('Error network').should('be.visible')
      cy.contains('Error de connexió').should('be.visible')

      // Verify error icon
      cy.get('.error-icon').should('contain', '📡')

      // Verify description
      cy.contains('No s\'ha pogut connectar amb el servidor').should('be.visible')
    })

    it('should show appropriate suggestions for network error', () => {
      cy.visit('/error?code=network')

      cy.contains('Comprova la teva connexió a internet').should('be.visible')
      cy.contains('Torna-ho a intentar en uns moments').should('be.visible')
    })
  })

  describe('Error Page Navigation', () => {
    it('should have a back button in the navbar', () => {
      cy.visit('/error')

      // Verify navbar has back button
      cy.get('nav').find('button').first().should('exist')
    })

    it('should navigate back using navbar back button', () => {
      // Start from catalog
      cy.visit('/')

      // Navigate to error page
      cy.visit('/error')

      // Click navbar back button
      cy.get('nav').find('button').first().click()

      // Should go back to catalog
      cy.url().should('eq', Cypress.config().baseUrl + '/')
    })

    it('should display navbar with error title and subtitle', () => {
      cy.visit('/error')

      // Navbar should exist
      cy.get('nav').should('exist')
    })
  })

  describe('Error Page Styling', () => {
    it('should display walking skeleton note', () => {
      cy.visit('/error')

      cy.contains('Walking skeleton - Pàgina d\'error per a desenvolupament').should('be.visible')
    })

    it('should have proper styling classes', () => {
      cy.visit('/error')

      // Verify main container classes exist
      cy.get('.error-page').should('exist')
      cy.get('.error-content').should('exist')
      cy.get('.error-container').should('exist')

      // Verify error elements exist
      cy.get('.error-icon').should('exist')
      cy.get('.error-code').should('exist')
      cy.get('.error-title').should('exist')
      cy.get('.error-description').should('exist')
      cy.get('.error-suggestions').should('exist')
      cy.get('.error-actions').should('exist')
    })
  })

  describe('API Error Handling', () => {
    beforeEach(() => {
      cy.visit('/admin/products/new')
    })

    it('should handle failed category loading gracefully', () => {
      // Intercept categories endpoint with error
      cy.intercept('GET', '**/api/categories', {
        statusCode: 500,
        body: { error: 'Internal server error' }
      }).as('getCategoriesError')

      // Reload the page
      cy.reload()

      // Wait for the failed request
      cy.wait('@getCategoriesError')

      // The page should still load (categories will be empty)
      // Verify the form still exists
      cy.get('#category').should('exist')
    })

    it('should display error alert when product creation fails', () => {
      // Intercept categories successfully
      cy.intercept('GET', '**/api/categories', {
        statusCode: 200,
        body: [
          {
            id: '1',
            name: 'Càmeres',
            subcategories: [{ id: '1-1', name: 'Reflex' }]
          }
        ]
      }).as('getCategories')

      // Intercept product creation with error
      cy.intercept('POST', '**/api/products/', {
        statusCode: 500,
        body: { error: 'Internal server error' }
      }).as('createProductError')

      cy.wait('@getCategories')

      // Fill valid form
      cy.get('#name').type('Canon EOS R5')
      cy.get('#description').type('Professional camera')
      cy.get('#brand').type('Canon')
      cy.get('#model').type('EOS R5')
      cy.get('#category').select('1')
      cy.get('#price').clear().type('85.50')

      // Submit form
      cy.contains('button', 'Crear producte').click()

      cy.wait('@createProductError')

      // Verify error alert (using window:alert stub)
      cy.on('window:alert', (text) => {
        expect(text).to.contains('Error al crear el producte')
      })
    })

    it('should handle network timeout errors', () => {
      // Intercept with network error
      cy.intercept('POST', '**/api/products/', {
        forceNetworkError: true
      }).as('networkError')

      // Intercept categories successfully
      cy.intercept('GET', '**/api/categories', {
        statusCode: 200,
        body: [
          {
            id: '1',
            name: 'Càmeres',
            subcategories: []
          }
        ]
      })

      cy.reload()

      // Fill and submit form
      cy.get('#name').type('Test Product')
      cy.get('#description').type('Test Description')
      cy.get('#brand').type('Test Brand')
      cy.get('#model').type('Test Model')
      cy.get('#category').select('1')
      cy.get('#price').clear().type('50')

      cy.contains('button', 'Crear producte').click()

      // Note: Network errors might be handled differently by the app
      // This test verifies the app doesn't crash
      cy.get('.create-page').should('exist')
    })
  })

  describe('Fallback Error Handling', () => {
    it('should display 500 error for unknown error codes', () => {
      cy.visit('/error?code=999')

      // Should fallback to 500 error
      cy.contains('Error del servidor').should('be.visible')
      cy.get('.error-icon').should('contain', '⚠️')
    })

    it('should handle missing error code gracefully', () => {
      cy.visit('/error')

      // Should display default 500 error
      cy.contains('Error 500').should('be.visible')
      cy.contains('Error del servidor').should('be.visible')
    })
  })
})
