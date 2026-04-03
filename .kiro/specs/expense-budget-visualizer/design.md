# Design Document: Expense & Budget Visualizer

## Overview

The Expense & Budget Visualizer is a client-side web application that provides users with an intuitive interface to track expenses and visualize spending patterns. The application is built entirely with vanilla JavaScript, HTML, and CSS, requiring no backend infrastructure or external dependencies.

The core functionality centers around transaction management, where users can add, view, and delete expense entries. Each transaction consists of an item name, amount, and category. The application provides real-time visual feedback through a dynamically updated pie chart that shows spending distribution across categories, along with a running total balance display.

All data persistence is handled through the browser's Local Storage API, ensuring that user data remains private and accessible offline. The application supports theme customization with dark and light modes, with user preferences persisted across sessions.

## Architecture

The application follows a modular, event-driven architecture with clear separation of concerns:

```mermaid
graph TD
    A[index.html] --> B[app.js]
    A --> C[styles.css]
    B --> D[TransactionManager]
    B --> E[CategoryManager]
    B --> F[StorageManager]
    B --> G[ChartRenderer]
    B --> H[ThemeManager]
    B --> I[UIController]
    
    D --> F
    E --> F
    H --> F
    
    I --> D
    I --> E
    I --> G
    I --> H
```

### Architectural Layers

1. **Presentation Layer** (HTML/CSS)
   - Static HTML structure (index.html)
   - Responsive CSS styling (styles.css)
   - Theme-aware styling with CSS variables

2. **Application Layer** (JavaScript Modules)
   - UIController: Manages DOM interactions and event handling
   - TransactionManager: Handles transaction business logic
   - CategoryManager: Manages category operations
   - ChartRenderer: Generates and updates the pie chart visualization
   - ThemeManager: Handles theme switching and persistence

3. **Data Layer**
   - StorageManager: Abstracts Local Storage operations
   - Provides CRUD operations for transactions and categories
   - Handles serialization/deserialization

### Data Flow

1. User interacts with UI (form submission, button clicks)
2. UIController captures events and delegates to appropriate managers
3. Managers update application state and persist via StorageManager
4. UIController updates DOM to reflect state changes
5. ChartRenderer recalculates and redraws visualizations

## Components and Interfaces

### StorageManager

Provides abstraction over Local Storage API with type-safe operations.

```javascript
class StorageManager {
  // Save transactions to Local Storage
  saveTransactions(transactions: Array<Transaction>): void
  
  // Load transactions from Local Storage
  loadTransactions(): Array<Transaction>
  
  // Save categories to Local Storage
  saveCategories(categories: Array<string>): void
  
  // Load categories from Local Storage
  loadCategories(): Array<string>
  
  // Save theme preference
  saveTheme(theme: string): void
  
  // Load theme preference
  loadTheme(): string | null
  
  // Clear all data (for testing/reset)
  clearAll(): void
}
```

### TransactionManager

Manages transaction lifecycle and business logic.

```javascript
class TransactionManager {
  constructor(storageManager: StorageManager)
  
  // Add a new transaction
  addTransaction(itemName: string, amount: number, category: string): Transaction
  
  // Delete a transaction by ID
  deleteTransaction(id: string): boolean
  
  // Get all transactions
  getAllTransactions(): Array<Transaction>
  
  // Calculate total balance
  calculateBalance(): number
  
  // Sort transactions by amount
  sortByAmount(ascending: boolean): Array<Transaction>
  
  // Sort transactions by category
  sortByCategory(): Array<Transaction>
  
  // Get spending by category
  getSpendingByCategory(): Map<string, number>
}
```

### CategoryManager

Handles category operations and validation.

```javascript
class CategoryManager {
  constructor(storageManager: StorageManager)
  
  // Get all categories (default + custom)
  getAllCategories(): Array<string>
  
  // Add a custom category
  addCategory(name: string): boolean
  
  // Check if category exists
  categoryExists(name: string): boolean
  
  // Get default categories
  getDefaultCategories(): Array<string>
}
```

### ChartRenderer

Generates and updates the pie chart visualization.

```javascript
class ChartRenderer {
  constructor(canvasElement: HTMLCanvasElement)
  
  // Render pie chart from spending data
  render(spendingByCategory: Map<string, number>): void
  
  // Clear the chart
  clear(): void
  
  // Show "no data" message
  showNoDataMessage(): void
}
```

### ThemeManager

Manages theme switching and persistence.

```javascript
class ThemeManager {
  constructor(storageManager: StorageManager)
  
  // Apply theme to document
  applyTheme(theme: string): void
  
  // Toggle between dark and light
  toggleTheme(): string
  
  // Get current theme
  getCurrentTheme(): string
  
  // Initialize theme from storage or default
  initializeTheme(): void
}
```

### UIController

Orchestrates UI interactions and updates.

```javascript
class UIController {
  constructor(
    transactionManager: TransactionManager,
    categoryManager: CategoryManager,
    chartRenderer: ChartRenderer,
    themeManager: ThemeManager
  )
  
  // Initialize event listeners
  initialize(): void
  
  // Handle form submission
  handleFormSubmit(event: Event): void
  
  // Handle transaction deletion
  handleDeleteTransaction(id: string): void
  
  // Handle theme toggle
  handleThemeToggle(): void
  
  // Handle category addition
  handleAddCategory(name: string): void
  
  // Handle sort by amount
  handleSortByAmount(): void
  
  // Handle sort by category
  handleSortByCategory(): void
  
  // Update transaction list display
  updateTransactionList(): void
  
  // Update balance display
  updateBalanceDisplay(): void
  
  // Update chart
  updateChart(): void
  
  // Update category dropdown
  updateCategoryDropdown(): void
  
  // Show validation error
  showValidationError(message: string): void
  
  // Clear form fields
  clearForm(): void
}
```

## Data Models

### Transaction

Represents a single expense entry.

```javascript
{
  id: string,           // Unique identifier (UUID or timestamp-based)
  itemName: string,     // Name of the item/expense
  amount: number,       // Positive number representing cost
  category: string,     // Category name
  timestamp: number     // Unix timestamp of creation
}
```

**Constraints:**
- `id`: Must be unique across all transactions
- `itemName`: Non-empty string
- `amount`: Positive number (> 0)
- `category`: Must exist in available categories
- `timestamp`: Unix timestamp in milliseconds

### Category

Categories are stored as a simple array of strings.

```javascript
Array<string>  // e.g., ["Food", "Transport", "Fun", "Custom Category"]
```

**Constraints:**
- Category names must be unique (case-insensitive comparison)
- Category names must be non-empty strings
- Default categories: ["Food", "Transport", "Fun"]

### Theme Preference

Stored as a simple string value.

```javascript
"light" | "dark"
```

**Default:** "light"

### Local Storage Schema

```javascript
{
  "transactions": [
    {
      "id": "1234567890",
      "itemName": "Groceries",
      "amount": 45.50,
      "category": "Food",
      "timestamp": 1704067200000
    }
  ],
  "categories": ["Food", "Transport", "Fun", "Entertainment"],
  "theme": "dark"
}
```

## UI/UX Design

### Layout Structure

```
┌─────────────────────────────────────────┐
│  Header                    [Theme Toggle]│
│  Total Balance: $XXX.XX                  │
├─────────────────────────────────────────┤
│  Add Transaction Form                    │
│  [Item Name] [Amount] [Category] [Add]   │
│  [Add Custom Category]                   │
├─────────────────────────────────────────┤
│  Transaction List          [Sort Options]│
│  ┌───────────────────────────────────┐  │
│  │ Item - $XX.XX - Category    [Del] │  │
│  │ Item - $XX.XX - Category    [Del] │  │
│  └───────────────────────────────────┘  │
├─────────────────────────────────────────┤
│  Spending Chart                          │
│  ┌───────────────────────────────────┐  │
│  │      [Pie Chart Visualization]     │  │
│  │                                    │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### Theme Design

**Light Mode:**
- Background: #ffffff
- Text: #333333
- Primary accent: #4CAF50
- Secondary accent: #2196F3
- Border: #e0e0e0

**Dark Mode:**
- Background: #1e1e1e
- Text: #e0e0e0
- Primary accent: #66BB6A
- Secondary accent: #42A5F5
- Border: #424242

### Responsive Behavior

- Mobile-first design approach
- Single column layout on mobile (<768px)
- Two-column layout on tablet/desktop (≥768px)
  - Left: Form and transaction list
  - Right: Chart visualization
- Chart scales proportionally to container

### Accessibility Considerations

- Semantic HTML elements (form, button, list)
- ARIA labels for interactive elements
- Keyboard navigation support
- Sufficient color contrast ratios (WCAG AA)
- Focus indicators for all interactive elements

## Technical Implementation Details

### File Structure

```
expense-budget-visualizer/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

### HTML Structure (index.html)

Key elements:
- `<div id="app">`: Main application container
- `<div id="balance-display">`: Total balance section
- `<form id="transaction-form">`: Input form
- `<div id="category-section">`: Category management
- `<ul id="transaction-list">`: Transaction list container
- `<canvas id="spending-chart">`: Chart canvas element
- `<button id="theme-toggle">`: Theme toggle button
- `<div id="sort-controls">`: Sort buttons

### CSS Architecture (styles.css)

- CSS Custom Properties for theme variables
- BEM naming convention for class names
- Mobile-first media queries
- Flexbox/Grid for layout
- Smooth transitions for theme switching

```css
:root {
  --bg-color: #ffffff;
  --text-color: #333333;
  --primary-color: #4CAF50;
  --secondary-color: #2196F3;
  --border-color: #e0e0e0;
}

[data-theme="dark"] {
  --bg-color: #1e1e1e;
  --text-color: #e0e0e0;
  --primary-color: #66BB6A;
  --secondary-color: #42A5F5;
  --border-color: #424242;
}
```

### JavaScript Implementation (app.js)

**Initialization Flow:**

1. DOMContentLoaded event fires
2. Initialize StorageManager
3. Initialize managers (Transaction, Category, Theme)
4. Initialize ChartRenderer with canvas element
5. Initialize UIController with all dependencies
6. Load data from Local Storage
7. Apply saved theme or default
8. Render initial UI state

**Event Handling:**

- Form submission: Validate inputs, add transaction, update UI
- Delete button: Remove transaction, update UI
- Theme toggle: Switch theme, save preference
- Sort buttons: Reorder list, update display
- Add category: Validate, add to list, update dropdown

**Validation Logic:**

```javascript
function validateTransaction(itemName, amount, category) {
  const errors = [];
  
  if (!itemName || itemName.trim() === '') {
    errors.push('Item name is required');
  }
  
  if (!amount || isNaN(amount) || amount <= 0) {
    errors.push('Amount must be a positive number');
  }
  
  if (!category || category === '') {
    errors.push('Category must be selected');
  }
  
  return errors;
}
```

**Chart Rendering:**

Using HTML5 Canvas API to draw pie chart:
1. Calculate total spending
2. Calculate percentage for each category
3. Calculate angles for pie slices
4. Draw slices with distinct colors
5. Add labels and percentages
6. Handle empty state

**Local Storage Operations:**

```javascript
// Storage keys
const STORAGE_KEYS = {
  TRANSACTIONS: 'expense_tracker_transactions',
  CATEGORIES: 'expense_tracker_categories',
  THEME: 'expense_tracker_theme'
};

// Save with error handling
function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Storage error:', e);
    return false;
  }
}
```

### Performance Considerations

- Debounce chart re-rendering on rapid updates
- Use document fragments for batch DOM updates
- Minimize reflows by batching style changes
- Cache DOM element references
- Use event delegation for transaction list

### Error Handling

- Try-catch blocks around Local Storage operations
- Graceful degradation if Local Storage is unavailable
- User-friendly error messages for validation failures
- Console logging for debugging
- Fallback to in-memory storage if Local Storage fails

### Browser Compatibility

- Target: Modern browsers (Chrome, Firefox, Safari, Edge)
- Required APIs:
  - Local Storage API
  - Canvas API
  - ES6+ JavaScript features (classes, arrow functions, template literals)
  - CSS Custom Properties
- No polyfills required for target browsers



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Empty Item Name Rejection

*For any* form submission where the item name is empty or contains only whitespace characters, the application should reject the submission and maintain the current transaction list unchanged.

**Validates: Requirements 1.2**

### Property 2: Positive Amount Validation

*For any* form submission, the application should only accept amounts that are positive numbers (greater than zero), rejecting negative numbers, zero, and non-numeric values.

**Validates: Requirements 1.3**

### Property 3: Category Selection Validation

*For any* form submission without a selected category, the application should reject the submission and maintain the current transaction list unchanged.

**Validates: Requirements 1.4**

### Property 4: Valid Transaction Addition

*For any* valid transaction (non-empty item name, positive amount, valid category), submitting the form should result in the transaction appearing in the transaction list.

**Validates: Requirements 1.5**

### Property 5: Form Clearing After Addition

*For any* successful transaction addition, the form fields (item name, amount, category) should be cleared and ready for the next entry.

**Validates: Requirements 1.6**

### Property 6: Custom Category Addition

*For any* valid custom category name (non-empty, unique), the application should allow adding it and it should appear in the category dropdown.

**Validates: Requirements 2.2**

### Property 7: Category Storage Round-Trip

*For any* custom category added by the user, saving to Local Storage and then loading should preserve the category name exactly.

**Validates: Requirements 2.3, 7.3**

### Property 8: Category Dropdown Completeness

*For any* set of available categories (default and custom), all categories should appear as options in the category dropdown.

**Validates: Requirements 2.4**

### Property 9: Duplicate Category Prevention

*For any* category name that already exists in the system (case-insensitive), attempting to add it again should be rejected.

**Validates: Requirements 2.5**

### Property 10: Transaction List Completeness

*For any* set of transactions in the system, all transactions should be displayed in the transaction list.

**Validates: Requirements 3.1**

### Property 11: Transaction Display Format

*For any* transaction displayed in the list, the rendered output should contain the item name, amount, and category.

**Validates: Requirements 3.2**

### Property 12: Delete Button Presence

*For any* transaction displayed in the list, a delete button should be present and associated with that transaction.

**Validates: Requirements 3.3**

### Property 13: Transaction Deletion

*For any* transaction in the list, deleting it should result in it no longer appearing in the transaction list.

**Validates: Requirements 3.4**

### Property 14: Sort by Amount Correctness

*For any* list of transactions, sorting by amount should produce a list where each transaction's amount is less than or equal to the next transaction's amount (ascending order).

**Validates: Requirements 3.5**

### Property 15: Sort by Category Correctness

*For any* list of transactions, sorting by category should produce a list where transactions are grouped by category in alphabetical order.

**Validates: Requirements 3.6**

### Property 16: Balance Calculation Correctness

*For any* set of transactions, the displayed total balance should always equal the sum of all transaction amounts, and should update immediately when transactions are added or deleted.

**Validates: Requirements 4.2, 4.3, 4.4**

### Property 17: Currency Formatting

*For any* balance value, the display should include proper currency formatting (e.g., dollar sign, two decimal places).

**Validates: Requirements 4.5**

### Property 18: Chart Reflects Transaction State

*For any* set of transactions, the pie chart should accurately reflect the current spending distribution by category, updating immediately when transactions are added or deleted.

**Validates: Requirements 5.1, 5.2, 5.3**

### Property 19: Category Percentage Sum

*For any* set of transactions with at least one transaction, the sum of all category percentages in the chart should equal 100%.

**Validates: Requirements 5.4**

### Property 20: Theme Application

*For any* theme toggle action, the application should immediately apply the selected theme (dark or light) to all UI elements.

**Validates: Requirements 6.2**

### Property 21: Theme Storage Round-Trip

*For any* theme preference (dark or light), saving it to Local Storage and then loading should preserve the theme preference exactly.

**Validates: Requirements 6.3, 6.4**

### Property 22: Transaction Storage Round-Trip

*For any* transaction added to the system, it should be immediately saved to Local Storage, and loading from Local Storage should retrieve the exact same transaction data (item name, amount, category).

**Validates: Requirements 7.1, 7.2, 7.4**

## Error Handling

### Validation Errors

**Input Validation:**
- Display user-friendly error messages for invalid inputs
- Highlight invalid fields with visual indicators (red border, error text)
- Prevent form submission until all validation passes
- Clear error messages when user corrects input

**Error Messages:**
- "Item name is required" - for empty item name
- "Amount must be a positive number" - for invalid amount
- "Please select a category" - for missing category
- "Category already exists" - for duplicate category names

### Storage Errors

**Local Storage Failures:**
- Detect when Local Storage is unavailable (private browsing, quota exceeded)
- Fall back to in-memory storage with warning message
- Display notification: "Data will not persist across sessions"
- Log errors to console for debugging

**Data Corruption:**
- Validate data structure when loading from Local Storage
- Handle malformed JSON gracefully
- Reset to default state if data is corrupted
- Display notification: "Data was reset due to corruption"

### Runtime Errors

**Chart Rendering:**
- Handle canvas API failures gracefully
- Display fallback message if chart cannot render
- Ensure application remains functional without chart

**General Error Handling:**
- Wrap critical operations in try-catch blocks
- Log errors to console with context
- Prevent errors from breaking entire application
- Provide user feedback for recoverable errors

## Testing Strategy

### Overview

The testing strategy employs a dual approach combining unit tests for specific examples and edge cases with property-based tests for universal correctness guarantees. This ensures both concrete behavior validation and comprehensive input coverage.

### Unit Testing

Unit tests focus on:
- **Specific Examples:** Verify concrete scenarios like adding a transaction with specific values
- **Edge Cases:** Test boundary conditions (empty lists, single transaction, maximum values)
- **Error Conditions:** Validate error handling for invalid inputs and storage failures
- **Integration Points:** Test interactions between components (e.g., UIController coordinating with managers)

**Example Unit Tests:**
- Test that default categories ["Food", "Transport", "Fun"] are present on initialization
- Test that balance display element exists at the top of the interface
- Test that empty transaction list shows "no data" message in chart
- Test that theme defaults to "light" when no preference is saved
- Test that deleting the last transaction shows empty state correctly

### Property-Based Testing

Property-based tests verify universal properties across randomized inputs (minimum 100 iterations per test). Each test references its corresponding design property.

**Property Test Library:** Use [fast-check](https://github.com/dubzzz/fast-check) for JavaScript property-based testing.

**Configuration:**
```javascript
fc.assert(
  fc.property(/* generators */, (/* inputs */) => {
    // Test property
  }),
  { numRuns: 100 }
);
```

**Test Tagging Format:**
```javascript
// Feature: expense-budget-visualizer, Property 1: Empty Item Name Rejection
test('property: empty item names are rejected', () => {
  // Test implementation
});
```

**Property Test Coverage:**

1. **Input Validation Properties (1-4):**
   - Generate random strings (empty, whitespace, valid)
   - Generate random numbers (negative, zero, positive, non-numeric)
   - Generate random category selections (none, valid)
   - Verify validation rules hold for all inputs

2. **Transaction Management Properties (5, 10, 13, 22):**
   - Generate random valid transactions
   - Verify addition, display, deletion, and persistence
   - Test with varying list sizes (0 to 100+ transactions)

3. **Category Management Properties (6-9):**
   - Generate random category names
   - Test uniqueness, persistence, and display
   - Include edge cases (special characters, long names)

4. **Sorting Properties (14-15):**
   - Generate random transaction lists
   - Verify sort order correctness
   - Test with duplicate amounts/categories

5. **Balance Calculation Property (16):**
   - Generate random transaction sets
   - Verify sum calculation accuracy
   - Test with various amount ranges

6. **Chart Properties (18-19):**
   - Generate random transaction distributions
   - Verify percentage calculations
   - Test category grouping accuracy

7. **Theme Properties (20-21):**
   - Test theme switching with random sequences
   - Verify persistence across simulated reloads

**Generators:**
```javascript
// Transaction generator
const transactionGen = fc.record({
  itemName: fc.string({ minLength: 1, maxLength: 50 }),
  amount: fc.float({ min: 0.01, max: 10000, noNaN: true }),
  category: fc.constantFrom('Food', 'Transport', 'Fun')
});

// Category name generator
const categoryNameGen = fc.string({ minLength: 1, maxLength: 30 })
  .filter(s => s.trim().length > 0);

// Invalid amount generator (for validation testing)
const invalidAmountGen = fc.oneof(
  fc.constant(0),
  fc.float({ max: -0.01 }),
  fc.constant(NaN),
  fc.constant('not a number')
);
```

### Test Organization

```
tests/
├── unit/
│   ├── storage-manager.test.js
│   ├── transaction-manager.test.js
│   ├── category-manager.test.js
│   ├── chart-renderer.test.js
│   ├── theme-manager.test.js
│   └── ui-controller.test.js
└── property/
    ├── validation.property.test.js
    ├── transactions.property.test.js
    ├── categories.property.test.js
    ├── sorting.property.test.js
    ├── balance.property.test.js
    ├── chart.property.test.js
    └── persistence.property.test.js
```

### Testing Tools

- **Test Runner:** Jest or Vitest
- **Property Testing:** fast-check
- **DOM Testing:** jsdom or happy-dom
- **Coverage Target:** 80%+ code coverage
- **CI Integration:** Run tests on every commit

### Manual Testing Checklist

- Visual verification of theme switching
- Responsive layout on different screen sizes
- Keyboard navigation and accessibility
- Browser compatibility (Chrome, Firefox, Safari, Edge)
- Local Storage quota handling
- Performance with large transaction lists (100+ items)

