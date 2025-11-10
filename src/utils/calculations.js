/**
 * Calculate profit and balance for a transaction
 * 
 * Business Logic:
 * - Cash In Amount: ADD to balance
 * - Cash Out Amount: SUBTRACT from balance
 * - Cash In Fees: ADD to balance (collected fees)
 * - Cash Out Fees: ADD to balance (collected fees)
 * - Net Profit: Only the fees collected (Cash In Fees + Cash Out Fees)
 */
export const calculateTransaction = (cashIn, cashOut, previousBalance = 0) => {
  const cashInAmount = parseFloat(cashIn.amount) || 0;
  const cashInFees = parseFloat(cashIn.fees) || 0;
  const cashOutAmount = parseFloat(cashOut.amount) || 0;
  const cashOutFees = parseFloat(cashOut.fees) || 0;
  
  // Net amounts including fees
  const cashInNet = cashInAmount + cashInFees;
  const cashOutNet = cashOutAmount - cashOutFees; // Subtract because fees are profit
  
  // Total Profit = Only the fees collected
  const totalProfit = cashInFees + cashOutFees;
  
  // Total Balance = Previous + Cash In + Fees - Cash Out
  // Formula: Previous + Cash In Amount + Cash In Fees + Cash Out Fees - Cash Out Amount
  const totalBalance = previousBalance + cashInAmount + cashInFees + cashOutFees - cashOutAmount;
  
  return { 
    totalProfit, 
    totalBalance,
    cashInNet,
    cashOutNet
  };
};

/**
 * Recalculate all transaction balances in sequence
 */
export const recalculateBalances = (transactions) => {
  let runningBalance = 0;
  
  return transactions.map(transaction => {
    const { totalProfit, totalBalance } = calculateTransaction(
      transaction.cashIn,
      transaction.cashOut,
      runningBalance
    );
    
    runningBalance = totalBalance;
    
    return {
      ...transaction,
      totalProfit,
      totalBalance
    };
  });
};

/**
 * Calculate summary statistics
 */
export const calculateSummary = (transactions) => {
  const summary = transactions.reduce((acc, transaction) => {
    const cashInAmount = parseFloat(transaction.cashIn.amount) || 0;
    const cashInFees = parseFloat(transaction.cashIn.fees) || 0;
    const cashOutAmount = parseFloat(transaction.cashOut.amount) || 0;
    const cashOutFees = parseFloat(transaction.cashOut.fees) || 0;
    
    return {
      totalCashIn: acc.totalCashIn + cashInAmount,
      totalCashOut: acc.totalCashOut - cashOutAmount, // Keep positive for display
      totalFees: acc.totalFees + cashInFees + cashOutFees,
      totalCashInFees: acc.totalCashInFees + cashInFees,
      totalCashOutFees: acc.totalCashOutFees + cashOutFees,
    };
  }, {
    totalCashIn: 0,
    totalCashOut: 0,
    totalFees: 0,
    totalCashInFees: 0,
    totalCashOutFees: 0,
  });
  
  // Current balance from last transaction
  const currentBalance = transactions.length > 0 
    ? transactions[transactions.length - 1].totalBalance 
    : 0;
  
  // Net Profit = Total of all fees collected
  const netProfit = summary.totalCashInFees + summary.totalCashOutFees;
  
  return {
    ...summary,
    currentBalance: currentBalance || 0,
    netProfit: netProfit || 0,
    transactionCount: transactions.length,
  };
};
