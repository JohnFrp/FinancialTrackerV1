import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@finance_tracker_transactions';

/**
 * Save transactions to AsyncStorage
 */
export const saveTransactions = async (transactions) => {
  try {
    const jsonValue = JSON.stringify(transactions);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    return { success: true };
  } catch (error) {
    console.error('Error saving transactions:', error);
    return { success: false, error };
  }
};

/**
 * Load transactions from AsyncStorage
 */
export const loadTransactions = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error loading transactions:', error);
    return [];
  }
};

/**
 * Clear all transactions
 */
export const clearAllTransactions = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return { success: true };
  } catch (error) {
    console.error('Error clearing transactions:', error);
    return { success: false, error };
  }
};

/**
 * Export transactions as JSON
 */
export const exportTransactionsJSON = (transactions) => {
  return JSON.stringify(transactions, null, 2);
};

/**
 * Export transactions as CSV
 */
export const exportTransactionsCSV = (transactions) => {
  const headers = [
    'No',
    'Date',
    'Cash In Amount',
    'Cash In Fees',
    'Cash Out Amount',
    'Cash Out Fees',
    'Total Profit',
    'Total Balance'
  ];
  
  const rows = transactions.map((transaction, index) => [
    index + 1,
    transaction.date,
    transaction.cashIn.amount || '',
    transaction.cashIn.fees || '',
    transaction.cashOut.amount || '',
    transaction.cashOut.fees || '',
    (transaction.totalProfit || 0).toFixed(2),
    (transaction.totalBalance || 0).toFixed(2)
  ]);
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');
  
  return csvContent;
};



/**
 * Import transactions from JSON
 */
export const importTransactionsJSON = (jsonString) => {
  try {
    const transactions = JSON.parse(jsonString);
    if (!Array.isArray(transactions)) {
      throw new Error('Invalid format: expected array');
    }
    return { success: true, transactions };
  } catch (error) {
    console.error('Error importing transactions:', error);
    return { success: false, error: error.message };
  }
};
