import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6366F1', // Indigo
    primaryContainer: '#E0E7FF',
    secondary: '#10B981', // Emerald
    secondaryContainer: '#D1FAE5',
    tertiary: '#F59E0B', // Amber
    tertiaryContainer: '#FEF3C7',
    error: '#EF4444',
    errorContainer: '#FEE2E2',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceVariant: '#F1F5F9',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    onBackground: '#0F172A',
    onSurface: '#1E293B',
    outline: '#CBD5E1',
    profit: '#10B981',
    loss: '#EF4444',
    neutral: '#64748B',
    success: '#10B981',
    warning: '#F59E0B',
  },
  roundness: 16,
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#818CF8',
    primaryContainer: '#4338CA',
    secondary: '#34D399',
    secondaryContainer: '#065F46',
    tertiary: '#FCD34D',
    tertiaryContainer: '#92400E',
    error: '#F87171',
    errorContainer: '#991B1B',
    background: '#0F172A',
    surface: '#1E293B',
    surfaceVariant: '#334155',
    profit: '#34D399',
    loss: '#F87171',
    neutral: '#94A3B8',
  },
  roundness: 16,
};

export const theme = lightTheme; // Default export
