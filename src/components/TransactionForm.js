import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { TextInput, Button, HelperText, Surface, Text, Modal, Portal } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { theme } from '../constants/theme';

// 1. Wrap the component function in forwardRef to accept a 'ref'
const TransactionForm = forwardRef(({ onSubmit, onCancel, initialData = null }, ref) => {
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [cashInAmount, setCashInAmount] = useState('');
  const [cashInFees, setCashInFees] = useState('');
  const [cashOutAmount, setCashOutAmount] = useState('');
  const [cashOutFees, setCashOutFees] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setDate(new Date(initialData.date));
      setCashInAmount(initialData.cashIn.amount?.toString() || '');
      setCashInFees(initialData.cashIn.fees?.toString() || '');
      setCashOutAmount(initialData.cashOut.amount?.toString() || '');
      setCashOutFees(initialData.cashOut.fees?.toString() || '');
    }
  }, [initialData]);

  const validateForm = () => {
    // ... (Your existing validateForm function - no changes)
    const newErrors = {};
    const hasAnyValue = cashInAmount || cashInFees || cashOutAmount || cashOutFees;
    if (!hasAnyValue) {
      newErrors.form = 'At least one amount field is required';
    }
    if (cashInAmount && parseFloat(cashInAmount) < 0) {
      newErrors.cashInAmount = 'Cannot be negative';
    }
    // ... (rest of validation) ...
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDateChange = (event, selectedDate) => {
    // ... (Your existing handleDateChange function - no changes)
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
      if (event.type === 'set' && selectedDate) {
        setDate(selectedDate);
      }
    } else {
      if (selectedDate) {
        setDate(selectedDate);
      }
    }
  };

  const handleIOSDateConfirm = () => {
    // ... (Your existing handleIOSDateConfirm function - no changes)
    setShowDatePicker(false);
  };

  const handleSubmit = () => {
    // ... (Your existing handleSubmit function - no changes)
    if (!validateForm()) {
      return;
    }
    const transactionData = {
      date,
      cashIn: {
        amount: cashInAmount ? parseFloat(cashInAmount) : null,
        fees: cashInFees ? parseFloat(cashInFees) : null,
      },
      cashOut: {
        amount: cashOutAmount ? parseFloat(cashOutAmount) : null,
        fees: cashOutFees ? parseFloat(cashOutFees) : null,
      },
    };
    onSubmit(transactionData);
  };

  const handleClear = () => {
    setDate(new Date()); // Reset the date
    setCashInAmount('');
    setCashInFees('');
    setCashOutAmount('');
    setCashOutFees('');
    setErrors({});
  };

  // 2. Use useImperativeHandle to expose functions to the parent
  useImperativeHandle(ref, () => ({
    /**
     * This exposes a function named `clear()` that the parent can call.
     * When the parent calls `formRef.current.clear()`,
     * this will run the internal `handleClear()` function.
     */
    clear: () => {
      handleClear();
    }
  }));

  return (
    <ScrollView style={styles.container}>
      {/* ... (All your existing JSX for the form) ... */}
      {/* ... (Date Picker, Inputs, Buttons, etc.) ... */}
      <View style={styles.formContainer}>
        {/* Date Picker Button */}
        <Button 
          mode="contained-tonal" 
          onPress={() => setShowDatePicker(true)}
          style={styles.dateButton}
          icon="calendar"
          contentStyle={styles.dateButtonContent}
        >
          {date.toLocaleDateString('en-GB', { 
            day: '2-digit', 
            month: 'short', 
            year: 'numeric' 
          })}
        </Button>

        {/* iOS Modal DatePicker */}
        {Platform.OS === 'ios' ? (
          <Portal>
            <Modal
              visible={showDatePicker}
              onDismiss={() => setShowDatePicker(false)}
              contentContainerStyle={styles.modalContainer}
            >
              <Surface style={styles.datePickerModal} elevation={4}>
                <Text variant="titleMedium" style={styles.modalTitle}>
                  Select Date
                </Text>
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="spinner"
                  onChange={handleDateChange}
                  textColor={theme.colors.onSurface}
                />
                <Button 
                  mode="contained" 
                  onPress={handleIOSDateConfirm}
                  style={styles.modalButton}
                >
                  Confirm
                </Button>
              </Surface>
            </Modal>
          </Portal>
        ) : (
          showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={handleDateChange}
            />
          )
        )}

        {/* Cash In Section */}
        <Surface style={styles.sectionContainer} elevation={1}>
          <View style={styles.sectionHeader}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              💰 Cash In
            </Text>
          </View>
          <TextInput
            label="Amount"
            value={cashInAmount}
            onChangeText={setCashInAmount}
            keyboardType="decimal-pad"
            mode="outlined"
            style={styles.input}
            error={!!errors.cashInAmount}
            left={<TextInput.Icon icon="cash-plus" />}
            outlineStyle={styles.inputOutline}
          />
          <HelperText type="error" visible={!!errors.cashInAmount}>
            {errors.cashInAmount}
          </HelperText>
          <TextInput
            label="Fees"
            value={cashInFees}
            onChangeText={setCashInFees}
            keyboardType="decimal-pad"
            mode="outlined"
            style={styles.input}
            error={!!errors.cashInFees}
            left={<TextInput.Icon icon="currency-usd" />}
            outlineStyle={styles.inputOutline}
          />
          <HelperText type="error" visible={!!errors.cashInFees}>
            {errors.cashInFees}
          </HelperText>
        </Surface>

        {/* Cash Out Section */}
        <Surface style={styles.sectionContainer} elevation={1}>
           <View style={styles.sectionHeader}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              💸 Cash Out
            </Text>
          </View>
          <TextInput
            label="Amount"
            value={cashOutAmount}
            onChangeText={setCashOutAmount}
            keyboardType="decimal-pad"
            mode="outlined"
            style={styles.input}
            error={!!errors.cashOutAmount}
            left={<TextInput.Icon icon="cash-minus" />}
            outlineStyle={styles.inputOutline}
          />
          <HelperText type="error" visible={!!errors.cashOutAmount}>
            {errors.cashOutAmount}
          </HelperText>
          <TextInput
            label="Fees"
            value={cashOutFees}
            onChangeText={setCashOutFees}
            keyboardType="decimal-pad"
            mode="outlined"
            style={styles.input}
            error={!!errors.cashOutFees}
            left={<TextInput.Icon icon="currency-usd" />}
            outlineStyle={styles.inputOutline}
          />
          <HelperText type="error" visible={!!errors.cashOutFees}>
            {errors.cashOutFees}
          </HelperText>
        </Surface>

        {/* Form Error */}
        <HelperText type="error" visible={!!errors.form} style={styles.formError}>
          {errors.form}
        </HelperText>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <Button 
            mode="contained" 
            onPress={handleSubmit}
            style={styles.button}
            icon="content-save"
            contentStyle={styles.buttonContent}
          >
            Save Transaction
          </Button>
          <Button 
            mode="outlined" 
            onPress={handleClear}
            style={styles.button}
            icon="eraser"
            contentStyle={styles.buttonContent}
          >
            Clear Form
          </Button>
          {onCancel && (
            <Button 
              mode="text" 
              onPress={onCancel}
              style={styles.button}
            >
              Cancel
            </Button>
          )}
        </View>
      </View>
    </ScrollView>
  );
});

// 3. Export the component
export default TransactionForm;

const styles = StyleSheet.create({
  // ... (All your existing styles) ...
  container: {
    flex: 1,
  },
  formContainer: {
    padding: 16,
  },
  dateButton: {
    marginBottom: 20,
    borderRadius: 12,
  },
  dateButtonContent: {
    paddingVertical: 8,
  },
  modalContainer: {
    padding: 20,
  },
  datePickerModal: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    marginBottom: 16,
    fontWeight: '600',
  },
  modalButton: {
    marginTop: 16,
    width: '100%',
    borderRadius: 8,
  },
  sectionContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: theme.colors?.outlineVariant || '#E0E0E0',
  },
  sectionHeader: {
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: theme.colors?.primary || '#6200EE',
  },
  sectionTitle: {
    fontWeight: '700',
    color: theme.colors?.primary || '#6200EE',
  },
  input: {
    marginBottom: 4,
    backgroundColor: 'transparent',
  },
  inputOutline: {
    borderRadius: 12,
    borderWidth: 1.5,
  },
  buttonContainer: {
    marginTop: 8,
    gap: 12,
  },
  button: {
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  formError: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8,
  },
});