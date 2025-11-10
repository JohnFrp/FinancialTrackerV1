// 1. Import useRef
import React, { useRef, useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Snackbar } from 'react-native-paper';
import TransactionForm from '../components/TransactionForm';
import { useTransactions } from '../context/TransactionContext';
import { theme } from '../constants/theme';

export default function AddTransactionScreen({ navigation }) {
  const { addTransaction } = useTransactions();
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  
  // 2. Create a ref to hold a reference to the form
  const formRef = useRef(null);

  const handleSubmit = async (transactionData) => {
    const result = await addTransaction(transactionData);
    
    if (result.success) {
      setSnackbarMessage('Transaction added successfully!');
      setSnackbarVisible(true);
      
      // 3. Call the 'clear' function on the form's ref
      if (formRef.current) {
        formRef.current.clear();
      }
      
      // 4. (Optional) I've removed the navigation.
      // You will now stay on this screen to add another transaction.
      /*
      setTimeout(() => {
        navigation.navigate('Transactions');
      }, 1000);
      */

    } else {
      Alert.alert('Error', 'Failed to add transaction');
    }
  };

  return (
    <View style={styles.container}>
      {/* 5. Pass the ref to the TransactionForm component */}
      <TransactionForm 
        onSubmit={handleSubmit} 
        ref={formRef} 
        // We still don't pass onCancel, so the main 'back' button
        // (from the stack navigator) will be used to cancel.
      />
      
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={2000}
        // I removed the "View" action since we aren't navigating
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});