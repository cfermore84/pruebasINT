/// <reference types="cypress" />

// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

/**
 * Custom command to intercept API calls to the orchestrator
 */
Cypress.Commands.add('interceptOrchestrator', () => {
  // Intercept categories endpoint
  cy.intercept('GET', '**/api/categories', {
    statusCode: 200,
    body: [
      {
        id: '1',
        name: 'Càmeres',
        subcategories: [
          { id: '1-1', name: 'Reflex' },
          { id: '1-2', name: 'Mirrorless' }
        ]
      },
      {
        id: '2',
        name: 'Objectius',
        subcategories: [
          { id: '2-1', name: 'Gran angular' },
          { id: '2-2', name: 'Telefoto' }
        ]
      }
    ]
  }).as('getCategories')

  // Intercept product creation endpoint
  cy.intercept('POST', '**/api/products/', {
    statusCode: 201,
    body: {
      id: 'test-product-id',
      name: 'Test Product',
      description: 'Test Description',
      brand: 'Test Brand',
      model: 'Test Model',
      categoryId: '1',
      subcategoryId: '1-1',
      pricePerDay: 50.00
    }
  }).as('createProduct')
})

// Prevent TypeScript errors
export {}
