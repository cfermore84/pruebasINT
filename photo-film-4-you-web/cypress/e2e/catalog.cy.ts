describe('Catalog Page', () => {
  beforeEach(() => {
    // Visit the catalog page before each test
    cy.visit('/')
  })

  it('should display the catalog page correctly', () => {
    // Verify the page title is displayed
    cy.contains('h2', 'Catàleg de productes').should('be.visible')

    // Verify the placeholder text is displayed
    cy.contains('Aquí anirà el catàleg de productes de Photo&Film4You').should('be.visible')

    // Verify the walking skeleton subtitle is displayed
    cy.contains('Walking skeleton - Implementació en desenvolupament').should('be.visible')
  })

  it('should display the navigation bar', () => {
    // Verify the NavBar is present
    cy.get('nav').should('exist')
  })

  it('should have an "Add Product" button in the navigation', () => {
    // Verify the "Afegir producte" button exists
    cy.contains('button', 'Afegir producte').should('be.visible')

    // Verify the button has the correct icon
    cy.contains('button', 'Afegir producte').find('.btn__icon').should('contain', '➕')
  })

  it('should navigate to product creation page when clicking "Add Product"', () => {
    // Click the "Afegir producte" button
    cy.contains('button', 'Afegir producte').click()

    // Verify navigation to the product creation page
    cy.url().should('include', '/admin/products/new')

    // Verify we're on the product creation page
    cy.contains('h1', 'Crear nou producte').should('be.visible')
  })

  it('should have proper styling for the catalog page', () => {
    // Verify the main container exists
    cy.get('.catalog-page').should('exist')

    // Verify the catalog content container exists
    cy.get('.catalog-content').should('exist')

    // Verify the placeholder container exists
    cy.get('.placeholder-container').should('exist')
  })

  it('should display the catalog as the home page', () => {
    // Verify we're on the root path
    cy.url().should('eq', Cypress.config().baseUrl + '/')

    // Verify the catalog content is visible
    cy.contains('h2', 'Catàleg de productes').should('be.visible')
  })
})
