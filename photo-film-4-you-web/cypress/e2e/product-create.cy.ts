describe('Product Create Page', () => {
  beforeEach(() => {
    // Intercept API calls
    cy.interceptOrchestrator()

    // Visit the product creation page
    cy.visit('/admin/products/new')
  })

  describe('Page Load and UI Elements', () => {
    it('should display the product creation page correctly', () => {
      // Verify the page title
      cy.contains('h2', 'Informació del producte').should('be.visible')

      // Verify the subtitle
      cy.contains('Omple tots els camps per afegir un nou producte al catàleg').should('be.visible')

      // Verify all form sections are present
      cy.contains('h3', 'Informació bàsica').should('be.visible')
      cy.contains('h3', 'Categorització').should('be.visible')
      cy.contains('h3', 'Preu').should('be.visible')
    })

    it('should display all form fields', () => {
      // Basic information fields
      cy.get('#name').should('exist')
      cy.get('#description').should('exist')
      cy.get('#brand').should('exist')
      cy.get('#model').should('exist')

      // Category fields
      cy.get('#category').should('exist')
      cy.get('#subcategory').should('exist')

      // Price field
      cy.get('#price').should('exist')
    })

    it('should have action buttons', () => {
      // Verify Cancel button
      cy.contains('button', 'Cancel·lar').should('be.visible')

      // Verify Submit button
      cy.contains('button', 'Crear producte').should('be.visible')
    })

    it('should load categories from API on mount', () => {
      // Wait for categories API call
      cy.wait('@getCategories')

      // Verify categories are loaded in the select
      cy.get('#category').find('option').should('have.length.at.least', 3) // 1 default + at least 2 categories

      // Verify category options
      cy.get('#category').should('contain', 'Càmeres')
      cy.get('#category').should('contain', 'Objectius')
    })
  })

  describe('Form Validation - Required Fields', () => {
    it('should show error when submitting empty form', () => {
      // Submit the form
      cy.contains('button', 'Crear producte').click()

      // Verify error messages appear
      cy.contains('Camp obligatori').should('be.visible')
    })

    it('should validate name is required', () => {
      // Leave name empty and submit
      cy.get('#name').clear()
      cy.contains('button', 'Crear producte').click()

      // Verify error message
      cy.contains('.error-message', 'Camp obligatori').should('be.visible')
    })

    it('should validate description is required', () => {
      // Fill other fields but leave description empty
      cy.get('#name').type('Test Product')
      cy.get('#description').clear()
      cy.contains('button', 'Crear producte').click()

      // Verify error message
      cy.get('#description').siblings('.error-message').should('contain', 'Camp obligatori')
    })

    it('should validate brand is required', () => {
      cy.get('#brand').clear()
      cy.contains('button', 'Crear producte').click()

      cy.get('#brand').siblings('.error-message').should('contain', 'Camp obligatori')
    })

    it('should validate model is required', () => {
      cy.get('#model').clear()
      cy.contains('button', 'Crear producte').click()

      cy.get('#model').siblings('.error-message').should('contain', 'Camp obligatori')
    })

    it('should validate category is required', () => {
      cy.get('#category').select('')
      cy.contains('button', 'Crear producte').click()

      cy.get('#category').siblings('.error-message').should('contain', 'Camp obligatori')
    })
  })

  describe('Form Validation - Field Length', () => {
    it('should validate name minimum length (3 characters)', () => {
      cy.get('#name').type('AB')
      cy.contains('button', 'Crear producte').click()

      cy.get('#name').siblings('.error-message')
        .should('contain', 'El nom ha de tenir una longitud mínima de 3 i màxima de 50')
    })

    it('should validate name maximum length (50 characters)', () => {
      cy.get('#name').type('A'.repeat(51))
      cy.contains('button', 'Crear producte').click()

      cy.get('#name').siblings('.error-message')
        .should('contain', 'El nom ha de tenir una longitud mínima de 3 i màxima de 50')
    })

    it('should validate description minimum length (3 characters)', () => {
      cy.get('#description').type('AB')
      cy.contains('button', 'Crear producte').click()

      cy.get('#description').siblings('.error-message')
        .should('contain', 'La descripció ha de tenir una longitud mínima de 3 i màxima de 500')
    })

    it('should validate description maximum length (500 characters)', () => {
      cy.get('#description').type('A'.repeat(501))
      cy.contains('button', 'Crear producte').click()

      cy.get('#description').siblings('.error-message')
        .should('contain', 'La descripció ha de tenir una longitud mínima de 3 i màxima de 500')
    })

    it('should validate brand length (3-20 characters)', () => {
      cy.get('#brand').type('AB')
      cy.contains('button', 'Crear producte').click()

      cy.get('#brand').siblings('.error-message')
        .should('contain', 'La marca ha de tenir una longitud mínima de 3 i màxima de 20')
    })

    it('should validate model length (3-20 characters)', () => {
      cy.get('#model').type('AB')
      cy.contains('button', 'Crear producte').click()

      cy.get('#model').siblings('.error-message')
        .should('contain', 'El model ha de tenir una longitud mínima de 3 i màxima de 20')
    })
  })

  describe('Form Validation - Invalid Characters', () => {
    it('should reject name with invalid characters', () => {
      cy.get('#name').type('Product@#$%')
      cy.contains('button', 'Crear producte').click()

      cy.get('#name').siblings('.error-message')
        .should('contain', 'El nom no pot contenir caràcters no suportats')
    })

    it('should reject description with invalid characters', () => {
      cy.get('#description').type('Description with @#$')
      cy.contains('button', 'Crear producte').click()

      cy.get('#description').siblings('.error-message')
        .should('contain', 'La descripció no pot contenir caràcters no suportats')
    })

    it('should reject brand with invalid characters', () => {
      cy.get('#brand').type('Brand@#$')
      cy.contains('button', 'Crear producte').click()

      cy.get('#brand').siblings('.error-message')
        .should('contain', 'La marca no pot contenir caràcters no suportats')
    })

    it('should reject model with invalid characters', () => {
      cy.get('#model').type('Model@#$')
      cy.contains('button', 'Crear producte').click()

      cy.get('#model').siblings('.error-message')
        .should('contain', 'El model no pot contenir caràcters no suportats')
    })
  })

  describe('Form Validation - Price', () => {
    it('should reject negative price', () => {
      cy.get('#name').type('Canon EOS R5')
      cy.get('#description').type('Professional mirrorless camera')
      cy.get('#brand').type('Canon')
      cy.get('#model').type('EOS R5')
      cy.get('#category').select('1')
      cy.get('#price').clear().type('-50')

      cy.contains('button', 'Crear producte').click()

      cy.contains('.error-message', 'El preu per dia no pot ser negatiu, 0 o superior a 1M')
        .should('be.visible')
    })

    it('should reject zero price', () => {
      cy.get('#name').type('Canon EOS R5')
      cy.get('#description').type('Professional mirrorless camera')
      cy.get('#brand').type('Canon')
      cy.get('#model').type('EOS R5')
      cy.get('#category').select('1')
      cy.get('#price').clear().type('0')

      cy.contains('button', 'Crear producte').click()

      cy.contains('.error-message', 'El preu per dia no pot ser negatiu, 0 o superior a 1M')
        .should('be.visible')
    })

    it('should reject price over 1 million', () => {
      cy.get('#name').type('Canon EOS R5')
      cy.get('#description').type('Professional mirrorless camera')
      cy.get('#brand').type('Canon')
      cy.get('#model').type('EOS R5')
      cy.get('#category').select('1')
      cy.get('#price').clear().type('1000001')

      cy.contains('button', 'Crear producte').click()

      cy.contains('.error-message', 'El preu per dia no pot ser negatiu, 0 o superior a 1M')
        .should('be.visible')
    })

    it('should accept decimal prices', () => {
      cy.get('#name').type('Canon EOS R5')
      cy.get('#description').type('Professional mirrorless camera')
      cy.get('#brand').type('Canon')
      cy.get('#model').type('EOS R5')
      cy.get('#category').select('1')
      cy.get('#price').clear().type('85.50')

      cy.contains('button', 'Crear producte').click()

      // Should not show price error
      cy.get('#price').siblings('.error-message').should('not.exist')
    })
  })

  describe('Category and Subcategory Functionality', () => {
    it('should load subcategories when category is selected', () => {
      // Wait for categories to load
      cy.wait('@getCategories')

      // Subcategory dropdown should be disabled initially
      cy.get('#subcategory').should('be.disabled')

      // Select a category
      cy.get('#category').select('1') // Càmeres

      // Subcategory dropdown should be enabled
      cy.get('#subcategory').should('not.be.disabled')

      // Verify subcategories are loaded
      cy.get('#subcategory').find('option').should('have.length.at.least', 2)
      cy.get('#subcategory').should('contain', 'Reflex')
      cy.get('#subcategory').should('contain', 'Mirrorless')
    })

    it('should clear subcategories when changing category', () => {
      cy.wait('@getCategories')

      // Select first category
      cy.get('#category').select('1')
      cy.get('#subcategory').select('1-1')

      // Change category
      cy.get('#category').select('2') // Objectius

      // Verify subcategories changed
      cy.get('#subcategory').should('contain', 'Gran angular')
      cy.get('#subcategory').should('contain', 'Telefoto')
    })
  })

  describe('Form Submission', () => {
    it('should successfully submit a valid product', () => {
      // Wait for categories to load
      cy.wait('@getCategories')

      // Fill the form with valid data
      cy.get('#name').type('Canon EOS R5')
      cy.get('#description').type('Càmera mirrorless professional de 45MP amb capacitat de vídeo 8K')
      cy.get('#brand').type('Canon')
      cy.get('#model').type('EOS R5')
      cy.get('#category').select('1')
      cy.get('#subcategory').select('1-2')
      cy.get('#price').clear().type('85.50')

      // Submit the form
      cy.contains('button', 'Crear producte').click()

      // Wait for product creation API call
      cy.wait('@createProduct')

      // Verify success alert (note: in a real app, this should be a toast or better UX)
      cy.on('window:alert', (text) => {
        expect(text).to.contains('Producte creat')
      })
    })

    it('should reset form after successful submission', () => {
      cy.wait('@getCategories')

      // Fill and submit the form
      cy.get('#name').type('Canon EOS R5')
      cy.get('#description').type('Càmera professional')
      cy.get('#brand').type('Canon')
      cy.get('#model').type('EOS R5')
      cy.get('#category').select('1')
      cy.get('#subcategory').select('1-2')
      cy.get('#price').clear().type('85.50')

      cy.contains('button', 'Crear producte').click()
      cy.wait('@createProduct')

      // Verify form is reset
      cy.get('#name').should('have.value', '')
      cy.get('#description').should('have.value', '')
      cy.get('#brand').should('have.value', '')
      cy.get('#model').should('have.value', '')
      cy.get('#price').should('have.value', '0')
    })
  })

  describe('Navigation', () => {
    it('should navigate back to catalog when clicking cancel', () => {
      cy.contains('button', 'Cancel·lar').click()

      // Verify we're back on the catalog page
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })

    it('should navigate back to catalog when clicking back button in navbar', () => {
      // Click the back button in the navbar
      cy.get('nav').find('button').first().click()

      // Verify we're back on the catalog page
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('h2', 'Catàleg de productes').should('be.visible')
    })
  })

  describe('Error Handling', () => {
    it('should display error message when API call fails', () => {
      // Intercept with error response
      cy.intercept('POST', '**/api/products/', {
        statusCode: 500,
        body: { error: 'Internal server error' }
      }).as('createProductError')

      cy.wait('@getCategories')

      // Fill valid form
      cy.get('#name').type('Canon EOS R5')
      cy.get('#description').type('Càmera professional')
      cy.get('#brand').type('Canon')
      cy.get('#model').type('EOS R5')
      cy.get('#category').select('1')
      cy.get('#price').clear().type('85.50')

      // Submit
      cy.contains('button', 'Crear producte').click()
      cy.wait('@createProductError')

      // Verify error alert
      cy.on('window:alert', (text) => {
        expect(text).to.contains('Error al crear el producte')
      })
    })
  })

  describe('Field Styling', () => {
    it('should apply error styling to invalid fields', () => {
      // Trigger validation
      cy.contains('button', 'Crear producte').click()

      // Verify error class is applied
      cy.get('#name.error').should('exist')
      cy.get('#description.error').should('exist')
      cy.get('#brand.error').should('exist')
      cy.get('#model.error').should('exist')
      cy.get('#category.error').should('exist')
    })

    it('should remove error styling when field becomes valid', () => {
      // Trigger validation
      cy.contains('button', 'Crear producte').click()

      // Verify error class exists
      cy.get('#name.error').should('exist')

      // Fill field with valid value
      cy.get('#name').type('Canon EOS R5')

      // Trigger validation again
      cy.contains('button', 'Crear producte').click()

      // Error class should be removed from name field
      cy.get('#name.error').should('not.exist')
    })
  })
})
