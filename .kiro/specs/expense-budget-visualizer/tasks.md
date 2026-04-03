# Implementation Plan: Expense & Budget Visualizer

## Overview

This implementation plan breaks down the Expense & Budget Visualizer into discrete coding tasks. The application will be built using vanilla JavaScript, HTML, and CSS with a modular architecture. Tasks are organized to build incrementally, starting with core infrastructure, then data management, UI components, and finally integration and testing.

## Tasks

- [x] 1. Set up project structure and HTML foundation
  - Create directory structure (css/, js/)
  - Create index.html with semantic HTML structure and all required elements (form, transaction list, canvas, theme toggle)
  - Include all necessary IDs and classes for JavaScript interaction
  - _Requirements: 8.1, 8.2, 8.3_

- [x] 2. Implement CSS styling and theme system
  - Create styles.css with CSS custom properties for theme variables
  - Implement light and dark theme color schemes
  - Add responsive layout with mobile-first approach
  - Style all UI components (form, buttons, transaction list, chart container)
  - Add smooth transitions for theme switching
  - _Requirements: 6.1, 6.2, 8.2_

- [x] 3. Implement StorageManager class
  - [x] 3.1 Create StorageManager class with Local Storage abstraction
    - Implement saveTransactions, loadTransactions methods
    - Implement saveCategories, loadCategories methods
    - Implement saveTheme, loadTheme methods
    - Implement clearAll method for testing
    - Add error handling for Local Storage operations
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 8.4_
  
  - [ ]* 3.2 Write property test for StorageManager
    - **Property 7: Category Storage Round-Trip**
    - **Property 21: Theme Storage Round-Trip**
    - **Property 22: Transaction Storage Round-Trip**
    - **Validates: Requirements 2.3, 6.3, 6.4, 7.1, 7.2, 7.3, 7.4**

- [x] 4. Implement CategoryManager class
  - [x] 4.1 Create CategoryManager class with category operations
    - Implement constructor with StorageManager dependency
    - Implement getAllCategories method (default + custom)
    - Implement addCategory method with validation
    - Implement categoryExists method
    - Implement getDefaultCategories method
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_
  
  - [ ]* 4.2 Write property test for CategoryManager
    - **Property 6: Custom Category Addition**
    - **Property 8: Category Dropdown Completeness**
    - **Property 9: Duplicate Category Prevention**
    - **Validates: Requirements 2.2, 2.4, 2.5**

- [x] 5. Implement TransactionManager class
  - [x] 5.1 Create TransactionManager class with transaction operations
    - Implement constructor with StorageManager dependency
    - Implement addTransaction method with ID generation
    - Implement deleteTransaction method
    - Implement getAllTransactions method
    - Implement calculateBalance method
    - Implement sortByAmount and sortByCategory methods
    - Implement getSpendingByCategory method
    - _Requirements: 1.5, 3.1, 3.4, 3.5, 3.6, 4.2, 4.3, 4.4, 5.4_
  
  - [ ]* 5.2 Write property test for TransactionManager
    - **Property 4: Valid Transaction Addition**
    - **Property 10: Transaction List Completeness**
    - **Property 13: Transaction Deletion**
    - **Property 14: Sort by Amount Correctness**
    - **Property 15: Sort by Category Correctness**
    - **Property 16: Balance Calculation Correctness**
    - **Validates: Requirements 1.5, 3.1, 3.4, 3.5, 3.6, 4.2, 4.3, 4.4**

- [x] 6. Checkpoint - Ensure core data layer tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Implement ThemeManager class
  - [x] 7.1 Create ThemeManager class with theme operations
    - Implement constructor with StorageManager dependency
    - Implement applyTheme method to update document data-theme attribute
    - Implement toggleTheme method
    - Implement getCurrentTheme method
    - Implement initializeTheme method to load saved preference or default
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_
  
  - [ ]* 7.2 Write property test for ThemeManager
    - **Property 20: Theme Application**
    - **Validates: Requirements 6.2**

- [x] 8. Implement ChartRenderer class
  - [x] 8.1 Create ChartRenderer class with Canvas API
    - Implement constructor with canvas element reference
    - Implement render method to draw pie chart from spending data
    - Calculate angles and percentages for each category
    - Draw pie slices with distinct colors
    - Add labels and percentage text
    - Implement clear method
    - Implement showNoDataMessage method
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_
  
  - [ ]* 8.2 Write property test for ChartRenderer
    - **Property 18: Chart Reflects Transaction State**
    - **Property 19: Category Percentage Sum**
    - **Validates: Requirements 5.1, 5.2, 5.3, 5.4**

- [x] 9. Implement input validation functions
  - [x] 9.1 Create validation functions for form inputs
    - Implement validateTransaction function
    - Validate item name (non-empty, trimmed)
    - Validate amount (positive number, not NaN)
    - Validate category (non-empty selection)
    - Return array of error messages
    - _Requirements: 1.2, 1.3, 1.4_
  
  - [ ]* 9.2 Write property test for validation functions
    - **Property 1: Empty Item Name Rejection**
    - **Property 2: Positive Amount Validation**
    - **Property 3: Category Selection Validation**
    - **Validates: Requirements 1.2, 1.3, 1.4**

- [x] 10. Implement UIController class - Part 1: Initialization and event setup
  - [x] 10.1 Create UIController class with dependency injection
    - Implement constructor accepting all manager dependencies
    - Cache DOM element references
    - Implement initialize method to set up event listeners
    - Add event listeners for form submission
    - Add event listeners for theme toggle
    - Add event listeners for sort buttons
    - _Requirements: 1.1, 6.1_
  
  - [ ]* 10.2 Write unit tests for UIController initialization
    - Test that all event listeners are attached
    - Test that DOM elements are cached correctly
    - _Requirements: 1.1_

- [x] 11. Implement UIController class - Part 2: Form handling
  - [x] 11.1 Implement form submission handler
    - Implement handleFormSubmit method
    - Extract form values
    - Call validation functions
    - Display validation errors if any
    - Call TransactionManager.addTransaction if valid
    - Clear form fields after successful addition
    - Update UI (transaction list, balance, chart)
    - _Requirements: 1.2, 1.3, 1.4, 1.5, 1.6_
  
  - [ ]* 11.2 Write property test for form handling
    - **Property 5: Form Clearing After Addition**
    - **Validates: Requirements 1.6**

- [x] 12. Implement UIController class - Part 3: Display updates
  - [x] 12.1 Implement UI update methods
    - Implement updateTransactionList method with document fragments
    - Implement updateBalanceDisplay method with currency formatting
    - Implement updateChart method
    - Implement updateCategoryDropdown method
    - Implement showValidationError method
    - Implement clearForm method
    - _Requirements: 3.1, 3.2, 3.3, 4.1, 4.5, 5.1_
  
  - [ ]* 12.2 Write property test for display updates
    - **Property 11: Transaction Display Format**
    - **Property 12: Delete Button Presence**
    - **Property 17: Currency Formatting**
    - **Validates: Requirements 3.2, 3.3, 4.5**

- [x] 13. Implement UIController class - Part 4: User actions
  - [x] 13.1 Implement action handlers
    - Implement handleDeleteTransaction method
    - Implement handleThemeToggle method
    - Implement handleAddCategory method
    - Implement handleSortByAmount method
    - Implement handleSortByCategory method
    - Update UI after each action
    - _Requirements: 3.4, 3.5, 3.6, 6.2_

- [x] 14. Checkpoint - Ensure UI layer tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 15. Implement application initialization and wiring
  - [x] 15.1 Create main initialization function
    - Wait for DOMContentLoaded event
    - Initialize StorageManager
    - Initialize CategoryManager with StorageManager
    - Initialize TransactionManager with StorageManager
    - Initialize ThemeManager with StorageManager
    - Get canvas element and initialize ChartRenderer
    - Initialize UIController with all dependencies
    - Call UIController.initialize()
    - Load data from Local Storage
    - Apply saved theme or default
    - Render initial UI state
    - _Requirements: 7.4, 7.5, 8.1, 8.3_
  
  - [ ]* 15.2 Write integration tests for initialization
    - Test that application initializes with empty Local Storage
    - Test that application loads saved data correctly
    - Test that default categories are present on first load
    - _Requirements: 7.4, 7.5_

- [-] 16. Add error handling and edge cases
  - [ ] 16.1 Implement comprehensive error handling
    - Add try-catch blocks around Local Storage operations
    - Implement fallback to in-memory storage if Local Storage fails
    - Add user notifications for storage errors
    - Handle data corruption gracefully with reset
    - Handle canvas rendering failures
    - Add console logging for debugging
    - _Requirements: 8.4_
  
  - [ ]* 16.2 Write unit tests for error handling
    - Test Local Storage quota exceeded scenario
    - Test malformed JSON in Local Storage
    - Test canvas API failures
    - _Requirements: 8.4_

- [ ] 17. Performance optimizations
  - [ ] 17.1 Implement performance improvements
    - Add debouncing for chart re-rendering
    - Use document fragments for batch DOM updates
    - Implement event delegation for transaction list
    - Cache DOM element references
    - Batch style changes to minimize reflows
    - _Requirements: 3.1_

- [x] 18. Final integration and polish
  - [x] 18.1 Final integration tasks
    - Verify all components work together correctly
    - Test with large transaction lists (100+ items)
    - Verify responsive layout on different screen sizes
    - Verify keyboard navigation works
    - Verify accessibility features (ARIA labels, focus indicators)
    - Test browser compatibility (Chrome, Firefox, Safari, Edge)
    - _Requirements: 8.1_
  
  - [ ]* 18.2 Write end-to-end integration tests
    - Test complete user flow: add transaction, view chart, delete transaction
    - Test theme switching with data persistence
    - Test category management with transactions
    - _Requirements: 1.5, 3.4, 5.2, 6.2_

- [ ] 19. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- The application uses vanilla JavaScript (ES6+), HTML5, and CSS3
- All data persistence uses Local Storage API
- No external dependencies or backend required
