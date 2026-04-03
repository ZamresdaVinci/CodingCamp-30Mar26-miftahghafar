// Storage keys
const STORAGE_KEYS = {
  TRANSACTIONS: 'expense_tracker_transactions',
  CATEGORIES: 'expense_tracker_categories',
  THEME: 'expense_tracker_theme'
};

// StorageManager class - provides abstraction over Local Storage API with fallback
class StorageManager {
  constructor() {
    // In-memory fallback storage
    this.memoryStorage = {
      transactions: [],
      categories: [],
      theme: null
    };
    
    // Check if Local Storage is available
    this.isLocalStorageAvailable = this._checkLocalStorageAvailability();
    
    if (!this.isLocalStorageAvailable) {
      console.warn('Local Storage is not available. Using in-memory storage. Data will not persist across sessions.');
    }
  }

  /**
   * Check if Local Storage is available and working
   * @returns {boolean} True if Local Storage is available
   */
  _checkLocalStorageAvailability() {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      console.error('Local Storage availability check failed:', e);
      return false;
    }
  }

  /**
   * Save transactions to Local Storage or memory fallback
   * @param {Array<Object>} transactions - Array of transaction objects
   */
  saveTransactions(transactions) {
    console.log('Saving transactions:', transactions.length, 'items');
    
    if (this.isLocalStorageAvailable) {
      try {
        localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
        console.log('Transactions saved to Local Storage successfully');
      } catch (e) {
        console.error('Failed to save transactions to Local Storage:', e);
        
        // Fall back to memory storage
        this.memoryStorage.transactions = transactions;
        this.isLocalStorageAvailable = false;
        
        throw new Error('Storage operation failed. Using in-memory storage.');
      }
    } else {
      // Use memory storage
      this.memoryStorage.transactions = transactions;
      console.log('Transactions saved to memory storage');
    }
  }

  /**
   * Load transactions from Local Storage or memory fallback
   * @returns {Array<Object>} Array of transaction objects, or empty array if none exist
   */
  loadTransactions() {
    console.log('Loading transactions...');
    
    if (this.isLocalStorageAvailable) {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
        
        if (!data) {
          console.log('No transactions found in Local Storage');
          return [];
        }
        
        const transactions = JSON.parse(data);
        
        // Validate data structure
        if (!Array.isArray(transactions)) {
          console.error('Corrupted transaction data: not an array. Resetting to empty array.');
          this.saveTransactions([]);
          return [];
        }
        
        console.log('Loaded', transactions.length, 'transactions from Local Storage');
        return transactions;
      } catch (e) {
        console.error('Failed to load transactions from Local Storage:', e);
        
        // Check if it's a JSON parse error (data corruption)
        if (e instanceof SyntaxError) {
          console.warn('Data corruption detected. Resetting transactions to empty array.');
          try {
            localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
          } catch (removeError) {
            console.error('Failed to remove corrupted data:', removeError);
          }
        }
        
        return [];
      }
    } else {
      // Use memory storage
      console.log('Loaded', this.memoryStorage.transactions.length, 'transactions from memory storage');
      return this.memoryStorage.transactions;
    }
  }

  /**
   * Save categories to Local Storage or memory fallback
   * @param {Array<string>} categories - Array of category names
   */
  saveCategories(categories) {
    console.log('Saving categories:', categories.length, 'items');
    
    if (this.isLocalStorageAvailable) {
      try {
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
        console.log('Categories saved to Local Storage successfully');
      } catch (e) {
        console.error('Failed to save categories to Local Storage:', e);
        
        // Fall back to memory storage
        this.memoryStorage.categories = categories;
        this.isLocalStorageAvailable = false;
        
        throw new Error('Storage operation failed. Using in-memory storage.');
      }
    } else {
      // Use memory storage
      this.memoryStorage.categories = categories;
      console.log('Categories saved to memory storage');
    }
  }

  /**
   * Load categories from Local Storage or memory fallback
   * @returns {Array<string>} Array of category names, or empty array if none exist
   */
  loadCategories() {
    console.log('Loading categories...');
    
    if (this.isLocalStorageAvailable) {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
        
        if (!data) {
          console.log('No categories found in Local Storage');
          return [];
        }
        
        const categories = JSON.parse(data);
        
        // Validate data structure
        if (!Array.isArray(categories)) {
          console.error('Corrupted category data: not an array. Resetting to empty array.');
          this.saveCategories([]);
          return [];
        }
        
        console.log('Loaded', categories.length, 'categories from Local Storage');
        return categories;
      } catch (e) {
        console.error('Failed to load categories from Local Storage:', e);
        
        // Check if it's a JSON parse error (data corruption)
        if (e instanceof SyntaxError) {
          console.warn('Data corruption detected. Resetting categories to empty array.');
          try {
            localStorage.removeItem(STORAGE_KEYS.CATEGORIES);
          } catch (removeError) {
            console.error('Failed to remove corrupted data:', removeError);
          }
        }
        
        return [];
      }
    } else {
      // Use memory storage
      console.log('Loaded', this.memoryStorage.categories.length, 'categories from memory storage');
      return this.memoryStorage.categories;
    }
  }

  /**
   * Save theme preference to Local Storage or memory fallback
   * @param {string} theme - Theme name ("light" or "dark")
   */
  saveTheme(theme) {
    console.log('Saving theme:', theme);
    
    if (this.isLocalStorageAvailable) {
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, theme);
        console.log('Theme saved to Local Storage successfully');
      } catch (e) {
        console.error('Failed to save theme to Local Storage:', e);
        
        // Fall back to memory storage
        this.memoryStorage.theme = theme;
        this.isLocalStorageAvailable = false;
        
        throw new Error('Storage operation failed. Using in-memory storage.');
      }
    } else {
      // Use memory storage
      this.memoryStorage.theme = theme;
      console.log('Theme saved to memory storage');
    }
  }

  /**
   * Load theme preference from Local Storage or memory fallback
   * @returns {string|null} Theme name or null if not set
   */
  loadTheme() {
    console.log('Loading theme...');
    
    if (this.isLocalStorageAvailable) {
      try {
        const theme = localStorage.getItem(STORAGE_KEYS.THEME);
        console.log('Loaded theme from Local Storage:', theme);
        return theme;
      } catch (e) {
        console.error('Failed to load theme from Local Storage:', e);
        return null;
      }
    } else {
      // Use memory storage
      console.log('Loaded theme from memory storage:', this.memoryStorage.theme);
      return this.memoryStorage.theme;
    }
  }

  /**
   * Clear all data from Local Storage or memory fallback (for testing/reset)
   */
  clearAll() {
    console.log('Clearing all storage...');
    
    if (this.isLocalStorageAvailable) {
      try {
        localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
        localStorage.removeItem(STORAGE_KEYS.CATEGORIES);
        localStorage.removeItem(STORAGE_KEYS.THEME);
        console.log('All data cleared from Local Storage');
      } catch (e) {
        console.error('Failed to clear Local Storage:', e);
        throw new Error('Storage operation failed');
      }
    } else {
      // Clear memory storage
      this.memoryStorage.transactions = [];
      this.memoryStorage.categories = [];
      this.memoryStorage.theme = null;
      console.log('All data cleared from memory storage');
    }
  }

  /**
   * Check if using fallback storage
   * @returns {boolean} True if using in-memory storage
   */
  isUsingFallbackStorage() {
    return !this.isLocalStorageAvailable;
  }
}

// TransactionManager class - manages transaction lifecycle and business logic
class TransactionManager {
  /**
   * @param {StorageManager} storageManager - Storage manager instance
   */
  constructor(storageManager) {
    this.storageManager = storageManager;
    this.transactions = this.storageManager.loadTransactions();
  }

  /**
   * Generate unique ID for transaction
   * @returns {string} Unique identifier
   */
  _generateId() {
    return Date.now().toString() + Math.random().toString(36).substring(2, 11);
  }

  /**
   * Add a new transaction
   * @param {string} itemName - Name of the item/expense
   * @param {number} amount - Positive number representing cost
   * @param {string} category - Category name
   * @returns {Object} The created transaction object
   * @throws {Error} If storage operation fails
   */
  addTransaction(itemName, amount, category) {
    console.log('Adding transaction:', itemName, amount, category);
    
    const transaction = {
      id: this._generateId(),
      itemName: itemName.trim(),
      amount: parseFloat(amount),
      category: category,
      timestamp: Date.now()
    };

    this.transactions.push(transaction);
    
    try {
      this.storageManager.saveTransactions(this.transactions);
      console.log('Transaction added successfully:', transaction.id);
    } catch (e) {
      console.error('Failed to save transaction:', e);
      // Transaction is still in memory, but not persisted
      throw e;
    }

    return transaction;
  }

  /**
   * Delete a transaction by ID
   * @param {string} id - Transaction ID to delete
   * @returns {boolean} True if transaction was deleted, false if not found
   * @throws {Error} If storage operation fails
   */
  deleteTransaction(id) {
    console.log('Deleting transaction:', id);
    
    const initialLength = this.transactions.length;
    this.transactions = this.transactions.filter(t => t.id !== id);

    if (this.transactions.length < initialLength) {
      try {
        this.storageManager.saveTransactions(this.transactions);
        console.log('Transaction deleted successfully:', id);
      } catch (e) {
        console.error('Failed to save after deletion:', e);
        // Transaction is removed from memory, but change not persisted
        throw e;
      }
      return true;
    }

    console.warn('Transaction not found:', id);
    return false;
  }

  /**
   * Get all transactions
   * @returns {Array<Object>} Array of all transaction objects
   */
  getAllTransactions() {
    return [...this.transactions];
  }

  /**
   * Calculate total balance (sum of all transaction amounts)
   * @returns {number} Total balance
   */
  calculateBalance() {
    return this.transactions.reduce((sum, transaction) => sum + transaction.amount, 0);
  }

  /**
   * Sort transactions by amount
   * @param {boolean} ascending - True for ascending order, false for descending
   * @returns {Array<Object>} Sorted array of transactions
   */
  sortByAmount(ascending = true) {
    const sorted = [...this.transactions].sort((a, b) => {
      return ascending ? a.amount - b.amount : b.amount - a.amount;
    });
    return sorted;
  }

  /**
   * Sort transactions by category (alphabetically)
   * @returns {Array<Object>} Sorted array of transactions
   */
  sortByCategory() {
    const sorted = [...this.transactions].sort((a, b) => {
      return a.category.localeCompare(b.category);
    });
    return sorted;
  }

  /**
   * Get spending by category
   * @returns {Map<string, number>} Map of category names to total spending amounts
   */
  getSpendingByCategory() {
    const spendingMap = new Map();

    this.transactions.forEach(transaction => {
      const currentAmount = spendingMap.get(transaction.category) || 0;
      spendingMap.set(transaction.category, currentAmount + transaction.amount);
    });

    return spendingMap;
  }
}

// CategoryManager class - handles category operations and validation
class CategoryManager {
  /**
   * @param {StorageManager} storageManager - Storage manager instance
   */
  constructor(storageManager) {
    this.storageManager = storageManager;
    this.defaultCategories = ['Food', 'Transport', 'Fun'];
  }

  /**
   * Get default categories
   * @returns {Array<string>} Array of default category names
   */
  getDefaultCategories() {
    return [...this.defaultCategories];
  }

  /**
   * Get all categories (default + custom)
   * @returns {Array<string>} Array of all category names
   */
  getAllCategories() {
    const customCategories = this.storageManager.loadCategories();
    return [...this.defaultCategories, ...customCategories];
  }

  /**
   * Check if category exists (case-insensitive)
   * @param {string} name - Category name to check
   * @returns {boolean} True if category exists, false otherwise
   */
  categoryExists(name) {
    if (!name || typeof name !== 'string') {
      return false;
    }
    const normalizedName = name.trim().toLowerCase();
    const allCategories = this.getAllCategories();
    return allCategories.some(cat => cat.toLowerCase() === normalizedName);
  }

  /**
   * Add a custom category with validation
   * @param {string} name - Category name to add
   * @returns {boolean} True if category was added, false if validation failed
   * @throws {Error} If storage operation fails
   */
  addCategory(name) {
    console.log('Adding category:', name);
    
    // Validate: non-empty string
    if (!name || typeof name !== 'string' || name.trim() === '') {
      console.warn('Invalid category name: empty or not a string');
      return false;
    }

    const trimmedName = name.trim();

    // Validate: no duplicates (case-insensitive)
    if (this.categoryExists(trimmedName)) {
      console.warn('Category already exists:', trimmedName);
      return false;
    }

    // Add to custom categories
    const customCategories = this.storageManager.loadCategories();
    customCategories.push(trimmedName);
    
    try {
      this.storageManager.saveCategories(customCategories);
      console.log('Category added successfully:', trimmedName);
    } catch (e) {
      console.error('Failed to save category:', e);
      // Category not persisted
      throw e;
    }

    return true;
  }
}

// ThemeManager class - manages theme switching and persistence
class ThemeManager {
  /**
   * @param {StorageManager} storageManager - Storage manager instance
   */
  constructor(storageManager) {
    this.storageManager = storageManager;
    this.currentTheme = null;
  }

  /**
   * Apply theme to document
   * @param {string} theme - Theme name ("light" or "dark")
   */
  applyTheme(theme) {
    if (theme !== 'light' && theme !== 'dark') {
      console.warn(`Invalid theme: ${theme}. Defaulting to light.`);
      theme = 'light';
    }

    document.documentElement.setAttribute('data-theme', theme);
    this.currentTheme = theme;
  }

  /**
   * Toggle between dark and light themes
   * @returns {string} The new theme after toggling
   */
  toggleTheme() {
    console.log('Toggling theme from:', this.currentTheme);
    
    const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(newTheme);
    
    try {
      this.storageManager.saveTheme(newTheme);
      console.log('Theme toggled successfully to:', newTheme);
    } catch (e) {
      console.error('Failed to save theme preference:', e);
      // Theme is applied but not persisted
      // Don't throw - theme change should still work in current session
    }
    
    return newTheme;
  }

  /**
   * Get current theme
   * @returns {string} Current theme name ("light" or "dark")
   */
  getCurrentTheme() {
    return this.currentTheme || 'light';
  }

  /**
   * Initialize theme from storage or default
   * Loads saved preference from Local Storage, or defaults to "light"
   */
  initializeTheme() {
    const savedTheme = this.storageManager.loadTheme();
    const themeToApply = savedTheme || 'light';
    this.applyTheme(themeToApply);
  }
}

// Validation functions for form inputs
/**
 * Validate transaction input data
 * @param {string} itemName - Item name to validate
 * @param {string|number} amount - Amount to validate
 * @param {string} category - Category to validate
 * @returns {Array<string>} Array of error messages (empty if valid)
 */
function validateTransaction(itemName, amount, category) {
  const errors = [];

  // Validate item name (non-empty, trimmed)
  if (!itemName || typeof itemName !== 'string' || itemName.trim() === '') {
    errors.push('Item name is required');
  }

  // Validate amount (positive number, not NaN)
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (!amount || isNaN(numAmount) || numAmount <= 0) {
    errors.push('Amount must be a positive number');
  }

  // Validate category (non-empty selection)
  if (!category || typeof category !== 'string' || category.trim() === '') {
    errors.push('Please select a category');
  }

  return errors;
}

// ChartRenderer class - generates and updates pie chart visualization
class ChartRenderer {
  /**
   * @param {HTMLCanvasElement} canvasElement - Canvas element for rendering
   */
  constructor(canvasElement) {
    this.canvas = canvasElement;
    
    try {
      this.ctx = canvasElement.getContext('2d');
      
      if (!this.ctx) {
        console.error('Failed to get 2D context from canvas');
        this.renderingAvailable = false;
      } else {
        this.renderingAvailable = true;
      }
    } catch (e) {
      console.error('Canvas context initialization failed:', e);
      this.ctx = null;
      this.renderingAvailable = false;
    }
    
    // Chart colors for different categories
    this.colors = [
      '#4CAF50', // Green
      '#2196F3', // Blue
      '#FF9800', // Orange
      '#9C27B0', // Purple
      '#F44336', // Red
      '#00BCD4', // Cyan
      '#FFEB3B', // Yellow
      '#795548', // Brown
      '#607D8B', // Blue Grey
      '#E91E63'  // Pink
    ];
  }

  /**
   * Render pie chart from spending data
   * @param {Map<string, number>} spendingByCategory - Map of category names to amounts
   */
  render(spendingByCategory) {
    console.log('Rendering chart...');
    
    // Check if rendering is available
    if (!this.renderingAvailable || !this.ctx) {
      console.error('Chart rendering not available');
      this.showRenderingError();
      return;
    }
    
    try {
      // Clear canvas first
      this.clear();

      // Check if there's data to display
      if (!spendingByCategory || spendingByCategory.size === 0) {
        this.showNoDataMessage();
        return;
      }

      // Calculate total spending
      let total = 0;
      spendingByCategory.forEach(amount => {
        total += amount;
      });

      if (total === 0) {
        this.showNoDataMessage();
        return;
      }

      // Set up canvas dimensions
      const width = this.canvas.width;
      const height = this.canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) / 2 - 40; // Leave margin for labels

      // Convert spending data to array for easier iteration
      const categories = Array.from(spendingByCategory.entries());
      
      // Draw pie slices
      let currentAngle = -Math.PI / 2; // Start at top (12 o'clock)

      categories.forEach(([category, amount], index) => {
        const percentage = (amount / total) * 100;
        const sliceAngle = (amount / total) * 2 * Math.PI;
        
        // Draw slice
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY);
        this.ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        this.ctx.closePath();
        
        // Fill with color
        this.ctx.fillStyle = this.colors[index % this.colors.length];
        this.ctx.fill();
        
        // Draw border
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        // Calculate label position (middle of slice, outside the pie)
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelRadius = radius + 20;
        const labelX = centerX + Math.cos(labelAngle) * labelRadius;
        const labelY = centerY + Math.sin(labelAngle) * labelRadius;

        // Draw label with category name and percentage
        this.ctx.fillStyle = '#333333';
        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(`${category}`, labelX, labelY - 8);
        this.ctx.fillText(`${percentage.toFixed(1)}%`, labelX, labelY + 8);

        currentAngle += sliceAngle;
      });
      
      console.log('Chart rendered successfully');
    } catch (e) {
      console.error('Chart rendering failed:', e);
      this.showRenderingError();
    }
  }

  /**
   * Clear the chart canvas
   */
  clear() {
    if (!this.renderingAvailable || !this.ctx) {
      return;
    }
    
    try {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    } catch (e) {
      console.error('Failed to clear canvas:', e);
    }
  }

  /**
   * Show "no data" message when there are no transactions
   */
  showNoDataMessage() {
    if (!this.renderingAvailable || !this.ctx) {
      return;
    }
    
    try {
      this.clear();
      
      const width = this.canvas.width;
      const height = this.canvas.height;
      
      this.ctx.fillStyle = '#999999';
      this.ctx.font = '16px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText('No data to visualize', width / 2, height / 2);
      this.ctx.font = '12px Arial';
      this.ctx.fillText('Add transactions to see spending chart', width / 2, height / 2 + 25);
    } catch (e) {
      console.error('Failed to show no data message:', e);
    }
  }

  /**
   * Show rendering error message
   */
  showRenderingError() {
    if (!this.ctx) {
      return;
    }
    
    try {
      this.clear();
      
      const width = this.canvas.width;
      const height = this.canvas.height;
      
      this.ctx.fillStyle = '#F44336';
      this.ctx.font = '16px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText('Chart rendering unavailable', width / 2, height / 2);
      this.ctx.font = '12px Arial';
      this.ctx.fillStyle = '#999999';
      this.ctx.fillText('The application will continue to work without the chart', width / 2, height / 2 + 25);
    } catch (e) {
      console.error('Failed to show rendering error message:', e);
    }
  }
}

// UIController class - orchestrates UI interactions and updates
class UIController {
  /**
   * @param {TransactionManager} transactionManager - Transaction manager instance
   * @param {CategoryManager} categoryManager - Category manager instance
   * @param {ChartRenderer} chartRenderer - Chart renderer instance
   * @param {ThemeManager} themeManager - Theme manager instance
   */
  constructor(transactionManager, categoryManager, chartRenderer, themeManager) {
    // Store manager dependencies
    this.transactionManager = transactionManager;
    this.categoryManager = categoryManager;
    this.chartRenderer = chartRenderer;
    this.themeManager = themeManager;

    // Cache DOM element references
    this.form = document.getElementById('transaction-form');
    this.itemNameInput = document.getElementById('item-name');
    this.amountInput = document.getElementById('amount');
    this.categorySelect = document.getElementById('category');
    this.formError = document.getElementById('form-error');
    
    this.themeToggleBtn = document.getElementById('theme-toggle');
    
    this.sortByAmountBtn = document.getElementById('sort-by-amount');
    this.sortByCategoryBtn = document.getElementById('sort-by-category');
    
    this.transactionList = document.getElementById('transaction-list');
    this.balanceAmount = document.querySelector('.balance-amount');
    this.canvas = document.getElementById('spending-chart');
    
    this.addCategoryBtn = document.getElementById('add-category-btn');
    this.customCategoryInput = document.getElementById('custom-category');
    this.categoryError = document.getElementById('category-error');

    // Create notification container if it doesn't exist
    this.notificationContainer = this._createNotificationContainer();

    // Bind event handlers to preserve 'this' context
    this.handleFormSubmit = this.handleFormSubmit.bind(this);
    this.handleThemeToggle = this.handleThemeToggle.bind(this);
    this.handleSortByAmount = this.handleSortByAmount.bind(this);
    this.handleSortByCategory = this.handleSortByCategory.bind(this);
  }

  /**
   * Create notification container for system messages
   * @returns {HTMLElement} Notification container element
   */
  _createNotificationContainer() {
    let container = document.getElementById('notification-container');
    
    if (!container) {
      container = document.createElement('div');
      container.id = 'notification-container';
      container.style.position = 'fixed';
      container.style.top = '20px';
      container.style.right = '20px';
      container.style.zIndex = '1000';
      container.style.maxWidth = '400px';
      document.body.appendChild(container);
    }
    
    return container;
  }

  /**
   * Show notification to user
   * @param {string} message - Notification message
   * @param {string} type - Notification type ('info', 'warning', 'error', 'success')
   * @param {number} duration - Duration in milliseconds (0 for persistent)
   */
  showNotification(message, type = 'info', duration = 5000) {
    console.log('Showing notification:', type, message);
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.padding = '15px 20px';
    notification.style.marginBottom = '10px';
    notification.style.borderRadius = '4px';
    notification.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
    notification.style.backgroundColor = this._getNotificationColor(type);
    notification.style.color = '#ffffff';
    notification.style.fontSize = '14px';
    notification.style.lineHeight = '1.5';
    notification.style.animation = 'slideIn 0.3s ease-out';
    notification.textContent = message;
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '×';
    closeBtn.style.float = 'right';
    closeBtn.style.marginLeft = '10px';
    closeBtn.style.background = 'none';
    closeBtn.style.border = 'none';
    closeBtn.style.color = '#ffffff';
    closeBtn.style.fontSize = '20px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.padding = '0';
    closeBtn.style.lineHeight = '1';
    closeBtn.onclick = () => {
      notification.remove();
    };
    
    notification.insertBefore(closeBtn, notification.firstChild);
    this.notificationContainer.appendChild(notification);
    
    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => {
        if (notification.parentNode) {
          notification.style.animation = 'slideOut 0.3s ease-in';
          setTimeout(() => notification.remove(), 300);
        }
      }, duration);
    }
  }

  /**
   * Get notification background color based on type
   * @param {string} type - Notification type
   * @returns {string} CSS color value
   */
  _getNotificationColor(type) {
    const colors = {
      info: '#2196F3',
      warning: '#FF9800',
      error: '#F44336',
      success: '#4CAF50'
    };
    return colors[type] || colors.info;
  }

  /**
   * Initialize event listeners
   */
  initialize() {
    // Set up form submission listener
    this.form.addEventListener('submit', this.handleFormSubmit);
    
    // Set up theme toggle listener
    this.themeToggleBtn.addEventListener('click', this.handleThemeToggle);
    
    // Set up sort button listeners
    this.sortByAmountBtn.addEventListener('click', this.handleSortByAmount);
    this.sortByCategoryBtn.addEventListener('click', this.handleSortByCategory);
    
    // Set up add category button listener
    this.addCategoryBtn.addEventListener('click', () => {
      this.handleAddCategory();
    });
  }

  /**
   * Handle form submission
   * @param {Event} event - Form submit event
   */
  handleFormSubmit(event) {
    event.preventDefault();
    
    // Extract form values
    const itemName = this.itemNameInput.value;
    const amount = this.amountInput.value;
    const category = this.categorySelect.value;
    
    // Validate transaction
    const errors = validateTransaction(itemName, amount, category);
    
    // Display validation errors if any
    if (errors.length > 0) {
      this.showValidationError(errors.join('. '));
      return;
    }
    
    // Add transaction if valid
    try {
      this.transactionManager.addTransaction(itemName, amount, category);
      
      // Clear form fields after successful addition
      this.clearForm();
      
      // Update UI components
      this.updateTransactionList();
      this.updateBalanceDisplay();
      this.updateChart();
    } catch (e) {
      console.error('Error adding transaction:', e);
      this.showNotification(
        'Transaction added but could not be saved. Data will not persist across sessions.',
        'warning',
        7000
      );
      
      // Still update UI even if storage failed
      this.clearForm();
      this.updateTransactionList();
      this.updateBalanceDisplay();
      this.updateChart();
    }
  }

  /**
   * Handle theme toggle
   */
  handleThemeToggle() {
    this.themeManager.toggleTheme();
  }

  /**
   * Handle sort by amount
   */
  handleSortByAmount() {
    const sortedTransactions = this.transactionManager.sortByAmount(true);
    this.transactionManager.transactions = sortedTransactions;
    this.updateTransactionList();
  }

  /**
   * Handle sort by category
   */
  handleSortByCategory() {
    const sortedTransactions = this.transactionManager.sortByCategory();
    this.transactionManager.transactions = sortedTransactions;
    this.updateTransactionList();
  }

  /**
   * Handle add custom category
   */
  handleAddCategory() {
    const categoryName = this.customCategoryInput.value;
    
    // Attempt to add category
    try {
      const added = this.categoryManager.addCategory(categoryName);
      
      if (added) {
        // Clear input field
        this.customCategoryInput.value = '';
        
        // Clear any error messages
        this.categoryError.textContent = '';
        this.categoryError.style.display = 'none';
        
        // Update category dropdown
        this.updateCategoryDropdown();
        
        // Show success notification
        this.showNotification(`Category "${categoryName.trim()}" added successfully`, 'success', 3000);
      } else {
        // Show error message
        let errorMessage = 'Failed to add category';
        
        if (!categoryName || categoryName.trim() === '') {
          errorMessage = 'Category name cannot be empty';
        } else if (this.categoryManager.categoryExists(categoryName)) {
          errorMessage = 'Category already exists';
        }
        
        this.categoryError.textContent = errorMessage;
        this.categoryError.style.display = 'block';
        
        // Auto-hide error after 5 seconds
        setTimeout(() => {
          this.categoryError.textContent = '';
          this.categoryError.style.display = 'none';
        }, 5000);
      }
    } catch (e) {
      console.error('Error adding category:', e);
      this.showNotification(
        'Category could not be saved. Data will not persist across sessions.',
        'warning',
        7000
      );
      
      // Still update UI even if storage failed
      this.customCategoryInput.value = '';
      this.updateCategoryDropdown();
    }
  }

  /**
   * Update transaction list display with document fragments
   */
  updateTransactionList() {
    // Get all transactions
    const transactions = this.transactionManager.getAllTransactions();
    
    // Clear existing list
    this.transactionList.innerHTML = '';
    
    // Use document fragment for efficient DOM updates
    const fragment = document.createDocumentFragment();
    
    // Create list items for each transaction
    transactions.forEach(transaction => {
      const li = document.createElement('li');
      li.className = 'transaction-item';
      li.setAttribute('data-id', transaction.id);
      
      // Create transaction info container
      const infoDiv = document.createElement('div');
      infoDiv.className = 'transaction-info';
      
      // Item name
      const nameSpan = document.createElement('span');
      nameSpan.className = 'transaction-name';
      nameSpan.textContent = transaction.itemName;
      
      // Amount
      const amountSpan = document.createElement('span');
      amountSpan.className = 'transaction-amount';
      amountSpan.textContent = `$${transaction.amount.toFixed(2)}`;
      
      // Category
      const categorySpan = document.createElement('span');
      categorySpan.className = 'transaction-category';
      categorySpan.textContent = transaction.category;
      
      infoDiv.appendChild(nameSpan);
      infoDiv.appendChild(amountSpan);
      infoDiv.appendChild(categorySpan);
      
      // Create delete button
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'btn-delete';
      deleteBtn.textContent = 'Delete';
      deleteBtn.setAttribute('aria-label', `Delete ${transaction.itemName}`);
      deleteBtn.addEventListener('click', () => {
        this.handleDeleteTransaction(transaction.id);
      });
      
      li.appendChild(infoDiv);
      li.appendChild(deleteBtn);
      fragment.appendChild(li);
    });
    
    // Append fragment to list
    this.transactionList.appendChild(fragment);
  }

  /**
   * Update balance display with currency formatting
   */
  updateBalanceDisplay() {
    const balance = this.transactionManager.calculateBalance();
    // Format with dollar sign and two decimal places
    this.balanceAmount.textContent = `$${balance.toFixed(2)}`;
  }

  /**
   * Update chart visualization
   */
  updateChart() {
    const spendingByCategory = this.transactionManager.getSpendingByCategory();
    this.chartRenderer.render(spendingByCategory);
  }

  /**
   * Update category dropdown with all available categories
   */
  updateCategoryDropdown() {
    const categories = this.categoryManager.getAllCategories();
    
    // Clear existing options except the first placeholder option
    this.categorySelect.innerHTML = '<option value="">Select a category</option>';
    
    // Add options for each category
    categories.forEach(category => {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category;
      this.categorySelect.appendChild(option);
    });
  }

  /**
   * Show validation error message
   * @param {string} message - Error message to display
   */
  showValidationError(message) {
    this.formError.textContent = message;
    this.formError.style.display = 'block';
    
    // Auto-hide error after 5 seconds
    setTimeout(() => {
      this.formError.textContent = '';
      this.formError.style.display = 'none';
    }, 5000);
  }

  /**
   * Clear form fields
   */
  clearForm() {
    this.itemNameInput.value = '';
    this.amountInput.value = '';
    this.categorySelect.value = '';
    
    // Clear any error messages
    this.formError.textContent = '';
    this.formError.style.display = 'none';
  }

  /**
   * Handle transaction deletion
   * @param {string} id - Transaction ID to delete
   */
  handleDeleteTransaction(id) {
    try {
      const deleted = this.transactionManager.deleteTransaction(id);
      
      if (deleted) {
        // Update UI components
        this.updateTransactionList();
        this.updateBalanceDisplay();
        this.updateChart();
      }
    } catch (e) {
      console.error('Error deleting transaction:', e);
      this.showNotification(
        'Transaction deleted but change could not be saved. Data will not persist across sessions.',
        'warning',
        7000
      );
      
      // Still update UI even if storage failed
      this.updateTransactionList();
      this.updateBalanceDisplay();
      this.updateChart();
    }
  }
}

// Main initialization function
/**
 * Initialize the application when DOM is ready
 * Sets up all managers, loads data, and renders initial UI state
 */
function initializeApp() {
  console.log('Initializing Expense & Budget Visualizer...');
  
  try {
    // Initialize StorageManager
    const storageManager = new StorageManager();
    
    // Initialize CategoryManager with StorageManager
    const categoryManager = new CategoryManager(storageManager);
    
    // Initialize TransactionManager with StorageManager
    const transactionManager = new TransactionManager(storageManager);
    
    // Initialize ThemeManager with StorageManager
    const themeManager = new ThemeManager(storageManager);
    
    // Get canvas element and initialize ChartRenderer
    const canvasElement = document.getElementById('spending-chart');
    const chartRenderer = new ChartRenderer(canvasElement);
    
    // Initialize UIController with all dependencies
    const uiController = new UIController(
      transactionManager,
      categoryManager,
      chartRenderer,
      themeManager
    );
    
    // Call UIController.initialize() to set up event listeners
    uiController.initialize();
    
    // Apply saved theme or default
    themeManager.initializeTheme();
    
    // Render initial UI state
    uiController.updateCategoryDropdown();
    uiController.updateTransactionList();
    uiController.updateBalanceDisplay();
    uiController.updateChart();
    
    // Show notification if using fallback storage
    if (storageManager.isUsingFallbackStorage()) {
      uiController.showNotification(
        'Local Storage is unavailable. Your data will not persist across sessions.',
        'warning',
        10000
      );
    }
    
    // Show notification if chart rendering is unavailable
    if (!chartRenderer.renderingAvailable) {
      uiController.showNotification(
        'Chart rendering is unavailable. The application will continue to work without visualizations.',
        'warning',
        10000
      );
    }
    
    console.log('Application initialized successfully');
  } catch (e) {
    console.error('Critical error during application initialization:', e);
    
    // Show error message to user
    const errorDiv = document.createElement('div');
    errorDiv.style.padding = '20px';
    errorDiv.style.margin = '20px';
    errorDiv.style.backgroundColor = '#F44336';
    errorDiv.style.color = '#ffffff';
    errorDiv.style.borderRadius = '4px';
    errorDiv.textContent = 'Failed to initialize application. Please refresh the page or check your browser settings.';
    document.body.insertBefore(errorDiv, document.body.firstChild);
  }
}

// Wait for DOMContentLoaded event before initializing
document.addEventListener('DOMContentLoaded', initializeApp);
