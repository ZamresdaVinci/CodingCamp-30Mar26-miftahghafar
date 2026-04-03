# Requirements Document

## Introduction

The Expense & Budget Visualizer is a client-side web application that helps users track their expenses and visualize their spending patterns. The application runs entirely in the browser using vanilla JavaScript, HTML, and CSS, with all data stored locally using the browser's Local Storage API. Users can add transactions with item names, amounts, and categories, view them in a list, see their total balance, and visualize spending distribution through a pie chart. The application supports both dark and light themes.

## Glossary

- **Application**: The Expense & Budget Visualizer web application
- **User**: A person using the application to track expenses
- **Transaction**: A spending entry with an item name, amount, and category
- **Category**: A classification for transactions (default: Food, Transport, Fun, or custom)
- **Local_Storage**: The browser's Local Storage API used for data persistence
- **Balance**: The sum of all transaction amounts
- **Chart**: A pie chart visualization showing spending distribution by category
- **Theme**: The visual appearance mode (dark or light)

## Requirements

### Requirement 1: Input Form for Transactions

**User Story:** As a User, I want to add new transactions with item name, amount, and category, so that I can track my spending.

#### Acceptance Criteria

1. THE Application SHALL provide input fields for Item Name, Amount, and Category
2. WHEN the User submits the form, THE Application SHALL validate that Item Name is not empty
3. WHEN the User submits the form, THE Application SHALL validate that Amount is a positive number
4. WHEN the User submits the form, THE Application SHALL validate that a Category is selected
5. WHEN all fields are valid, THE Application SHALL add the transaction to the list
6. WHEN a transaction is added, THE Application SHALL clear the form fields

### Requirement 2: Category Management

**User Story:** As a User, I want to use default categories and create custom ones, so that I can organize my transactions meaningfully.

#### Acceptance Criteria

1. THE Application SHALL provide default categories (Food, Transport, Fun)
2. THE Application SHALL allow the User to add custom categories
3. WHEN the User adds a custom category, THE Application SHALL save it to Local_Storage
4. THE Application SHALL display all available categories in the category dropdown
5. THE Application SHALL prevent duplicate category names

### Requirement 3: Transaction List Display

**User Story:** As a User, I want to view all my transactions in a list, so that I can review my spending history.

#### Acceptance Criteria

1. THE Application SHALL display all transactions in a scrollable list
2. WHEN displaying a transaction, THE Application SHALL show the item name, amount, and category
3. THE Application SHALL provide a delete button for each transaction
4. WHEN the User deletes a transaction, THE Application SHALL remove it from the list
5. THE Application SHALL allow the User to sort transactions by amount
6. THE Application SHALL allow the User to sort transactions by category

### Requirement 4: Total Balance Display

**User Story:** As a User, I want to see my total balance at the top, so that I can quickly understand my total spending.

#### Acceptance Criteria

1. THE Application SHALL display the total balance at the top of the interface
2. WHEN a transaction is added, THE Application SHALL update the total balance immediately
3. WHEN a transaction is deleted, THE Application SHALL update the total balance immediately
4. THE Application SHALL calculate the total balance as the sum of all transaction amounts
5. THE Application SHALL format the balance display with appropriate currency formatting

### Requirement 5: Visual Spending Chart

**User Story:** As a User, I want to see a pie chart of my spending by category, so that I can visualize my spending distribution.

#### Acceptance Criteria

1. THE Application SHALL display a pie chart showing spending distribution by category
2. WHEN a transaction is added, THE Application SHALL update the chart immediately
3. WHEN a transaction is deleted, THE Application SHALL update the chart immediately
4. THE Application SHALL calculate the percentage of total spending for each category
5. WHEN no transactions exist, THE Application SHALL display a message indicating no data to visualize

### Requirement 6: Dark and Light Mode Toggle

**User Story:** As a User, I want to toggle between dark and light themes, so that I can use the application comfortably in different lighting conditions.

#### Acceptance Criteria

1. THE Application SHALL provide a toggle control for switching between dark and light modes
2. WHEN the User toggles the theme, THE Application SHALL apply the selected theme immediately
3. WHEN the User toggles the theme, THE Application SHALL save the preference to Local_Storage
4. WHEN the Application loads, THE Application SHALL apply the User's saved theme preference
5. IF no theme preference is saved, THEN THE Application SHALL default to light mode

### Requirement 7: Data Persistence

**User Story:** As a User, I want my data to be saved automatically, so that I don't lose my transaction records.

#### Acceptance Criteria

1. WHEN the User adds a transaction, THE Application SHALL immediately save it to Local_Storage
2. WHEN the User deletes a transaction, THE Application SHALL immediately update Local_Storage
3. WHEN the User adds a custom category, THE Application SHALL immediately save it to Local_Storage
4. WHEN the Application loads, THE Application SHALL retrieve all transactions and categories from Local_Storage
5. IF Local_Storage is empty on first load, THEN THE Application SHALL initialize with default categories and no transactions

### Requirement 8: Technical Architecture

**User Story:** As a Developer, I want the application to follow the specified technical constraints, so that it meets the project requirements.

#### Acceptance Criteria

1. THE Application SHALL be built using HTML, CSS, and vanilla JavaScript only
2. THE Application SHALL use a single CSS file located in the css/ directory
3. THE Application SHALL use a single JavaScript file located in the js/ directory
4. THE Application SHALL use Local Storage for all data persistence
5. THE Application SHALL not require a backend server or external API calls
