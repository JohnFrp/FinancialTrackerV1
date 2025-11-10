import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Alert, FlatList } from 'react-native';
import { Portal, Modal, Snackbar, FAB, Searchbar, Chip, Text, useTheme } from 'react-native-paper';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import ModernTransactionRow from '../components/ModernTransactionRow';
import TransactionForm from '../components/TransactionForm';
import ConfirmDialog from '../components/ConfirmDialog';
import { useTransactions } from '../context/TransactionContext';

export default function HomeScreen({ navigation }) {
  const { 
    transactions, 
    updateTransaction, 
    deleteTransaction, 
    clearAll,
    exportData,
    refreshTransactions 
  } = useTransactions();
  
  const theme = useTheme();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [fabOpen, setFabOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, profit, loss

  const filteredTransactions = transactions.filter(t => {
    if (filterType === 'profit') return t.totalProfit > 0;
    if (filterType === 'loss') return t.totalProfit < 0;
    return true;
  });

  const handleEdit = useCallback((transaction) => {
    setSelectedTransaction(transaction);
    setEditModalVisible(true);
  }, []);

  const handleUpdate = useCallback(async (transactionData) => {
    const result = await updateTransaction(selectedTransaction.id, transactionData);
    
    if (result.success) {
      setEditModalVisible(false);
      setSelectedTransaction(null);
      showSnackbar('✓ Transaction updated');
    } else {
      Alert.alert('Error', 'Failed to update transaction');
    }
  }, [selectedTransaction, updateTransaction]);

  const handleDeletePress = useCallback((id) => {
    setTransactionToDelete(id);
    setDeleteDialogVisible(true);
  }, []);

  const confirmDelete = useCallback(async () => {
    const result = await deleteTransaction(transactionToDelete);
    setDeleteDialogVisible(false);
    setTransactionToDelete(null);
    
    if (result.success) {
      showSnackbar('✓ Transaction deleted');
    }
  }, [transactionToDelete, deleteTransaction]);

  const handleExport = useCallback(async (format) => {
    setFabOpen(false);
    
    try {
      const data = await exportData(format);
      const fileName = `transactions_${Date.now()}.${format}`;
      const fileUri = FileSystem.documentDirectory + fileName;
      
      await FileSystem.writeAsStringAsync(fileUri, data);
      await Sharing.shareAsync(fileUri);
      
      showSnackbar(`✓ Exported as ${format.toUpperCase()}`);
    } catch (error) {
      Alert.alert('Export Error', error.message || 'Failed to export');
    }
  }, [exportData]);

  const showSnackbar = useCallback((message) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  }, []);

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Transactions</Text>
      <Text style={styles.headerSubtitle}>
        {filteredTransactions.length} records
      </Text>
      
      <View style={styles.filterChips}>
        <Chip
          selected={filterType === 'all'}
          onPress={() => setFilterType('all')}
          style={styles.chip}
        >
          All
        </Chip>
        <Chip
          selected={filterType === 'profit'}
          onPress={() => setFilterType('profit')}
          style={styles.chip}
          icon="arrow-up"
        >
          Profit
        </Chip>
        <Chip
          selected={filterType === 'loss'}
          onPress={() => setFilterType('loss')}
          style={styles.chip}
          icon="arrow-down"
        >
          Loss
        </Chip>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📊</Text>
      <Text style={styles.emptyTitle}>No transactions yet</Text>
      <Text style={styles.emptyText}>
        Tap the + button to add your first transaction
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <ModernTransactionRow
            transaction={item}
            index={index}
            onEdit={handleEdit}
            onDelete={handleDeletePress}
          />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Action Button */}
      <FAB.Group
        open={fabOpen}
        visible
        icon={fabOpen ? 'close' : 'menu'}
        actions={[
          {
            icon: 'plus',
            label: 'Add Transaction',
            onPress: () => navigation.navigate('Add'),
          },
          {
            icon: 'file-export',
            label: 'Export CSV',
            onPress: () => handleExport('csv'),
          },
          {
            icon: 'code-json',
            label: 'Export JSON',
            onPress: () => handleExport('json'),
          },
          {
            icon: 'refresh',
            label: 'Refresh',
            onPress: () => {
              refreshTransactions();
              showSnackbar('✓ Refreshed');
            },
          },
        ]}
        onStateChange={({ open }) => setFabOpen(open)}
        style={styles.fab}
      />

      {/* Edit Modal */}
      <Portal>
        <Modal
          visible={editModalVisible}
          onDismiss={() => {
            setEditModalVisible(false);
            setSelectedTransaction(null);
          }}
          contentContainerStyle={styles.modal}
        >
          <TransactionForm
            onSubmit={handleUpdate}
            onCancel={() => {
              setEditModalVisible(false);
              setSelectedTransaction(null);
            }}
            initialData={selectedTransaction}
          />
        </Modal>
      </Portal>

      {/* Delete Dialog */}
      <ConfirmDialog
        visible={deleteDialogVisible}
        title="Delete Transaction"
        message="This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => {
          setDeleteDialogVisible(false);
          setTransactionToDelete(null);
        }}
      />

      {/* Snackbar */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={2000}
        style={styles.snackbar}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 16,
  },
  filterChips: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    borderRadius: 20,
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
  fab: {
    paddingBottom: 16,
  },
  modal: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 20,
    maxHeight: '85%',
  },
  snackbar: {
    marginBottom: 80,
  },
});
