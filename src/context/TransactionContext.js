import React, { createContext, useState, useEffect, useContext } from 'react';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { 
  saveTransactions, 
  loadTransactions, 
  clearAllTransactions,
  exportTransactionsCSV,
  exportTransactionsJSON,
  importTransactionsJSON
} from '../utils/storage';
import { calculateTransaction, recalculateBalances, calculateSummary } from '../utils/calculations';

const TransactionContext = createContext();

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within TransactionProvider');
  }
  return context;
};

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({
    currentBalance: 0,
    totalCashIn: 0,
    totalCashOut: 0,
    totalFees: 0,
    netProfit: 0,
    transactionCount: 0,
  });

  // Load transactions on mount
  useEffect(() => {
    loadInitialTransactions();
  }, []);

  // Update summary when transactions change
  useEffect(() => {
    setSummary(calculateSummary(transactions));
  }, [transactions]);

  const loadInitialTransactions = async () => {
    setLoading(true);
    const loadedTransactions = await loadTransactions();
    setTransactions(loadedTransactions);
    setLoading(false);
  };

  const addTransaction = async (transactionData) => {
    const previousBalance = transactions.length > 0 
      ? transactions[transactions.length - 1].totalBalance 
      : 0;

    const { totalProfit, totalBalance } = calculateTransaction(
      transactionData.cashIn,
      transactionData.cashOut,
      previousBalance
    );

    const newTransaction = {
      id: uuidv4(),
      date: transactionData.date.toISOString(),
      cashIn: transactionData.cashIn,
      cashOut: transactionData.cashOut,
      totalProfit,
      totalBalance,
    };

    const updatedTransactions = [...transactions, newTransaction];
    setTransactions(updatedTransactions);
    await saveTransactions(updatedTransactions);
    
    return { success: true, transaction: newTransaction };
  };

  const updateTransaction = async (id, transactionData) => {
    const index = transactions.findIndex(t => t.id === id);
    if (index === -1) {
      return { success: false, error: 'Transaction not found' };
    }

    const updatedTransactions = [...transactions];
    updatedTransactions[index] = {
      ...updatedTransactions[index],
      date: transactionData.date.toISOString(),
      cashIn: transactionData.cashIn,
      cashOut: transactionData.cashOut,
    };

    // Recalculate all balances from this point
    const recalculated = recalculateBalances(updatedTransactions);
    setTransactions(recalculated);
    await saveTransactions(recalculated);
    
    return { success: true };
  };

  const deleteTransaction = async (id) => {
    const updatedTransactions = transactions.filter(t => t.id !== id);
    const recalculated = recalculateBalances(updatedTransactions);
    setTransactions(recalculated);
    await saveTransactions(recalculated);
    
    return { success: true };
  };

  const clearAll = async () => {
    const result = await clearAllTransactions();
    if (result.success) {
      setTransactions([]);
    }
    return result;
  };

  const exportData = async (format = 'json') => {
    if (format === 'csv') {
      return exportTransactionsCSV(transactions);
    }
    return exportTransactionsJSON(transactions);
  };

  const importData = async (jsonString) => {
    const result = importTransactionsJSON(jsonString);
    if (result.success) {
      const recalculated = recalculateBalances(result.transactions);
      setTransactions(recalculated);
      await saveTransactions(recalculated);
    }
    return result;
  };

  const value = {
    transactions,
    loading,
    summary,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    clearAll,
    exportData,
    importData,
    refreshTransactions: loadInitialTransactions,
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
};

