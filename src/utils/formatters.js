import { format, parseISO } from 'date-fns';

/**
 * Format number with commas and 2 decimal places
 */
export const formatCurrency = (value) => {
  if (value === null || value === undefined || value === '') {
    return '-';
  }
  
  const num = parseFloat(value);
  if (isNaN(num)) return '-';
  
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};

/**
 * Format date as DD-MMM-YYYY
 */
export const formatDate = (date) => {
  try {
    if (typeof date === 'string') {
      return format(parseISO(date), 'dd-MMM-yyyy');
    }
    return format(date, 'dd-MMM-yyyy');
  } catch (error) {
    console.error('Date formatting error:', error);
    return 'Invalid Date';
  }
};

/**
 * Get color based on profit/loss
 */
export const getProfitColor = (value, theme) => {
  if (value === null || value === undefined) return theme.colors.text;
  const num = parseFloat(value);
  if (isNaN(num) || num === 0) return theme.colors.text;
  return num > 0 ? theme.colors.profit : theme.colors.loss;
};

/**
 * Format percentage
 */
export const formatPercentage = (value) => {
  return `${value.toFixed(2)}%`;
};
