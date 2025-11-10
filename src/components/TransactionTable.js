import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, Surface } from 'react-native-paper';
import TransactionRow from './TransactionRow';
import { theme } from '../constants/theme';

export default function TransactionTable({ 
  transactions, 
  onEdit, 
  onDelete 
}) {
  const renderHeader = () => (
    <Surface style={styles.header}>
      <Text style={[styles.headerCell, styles.indexCell]}>No.</Text>
      <Text style={[styles.headerCell, styles.dateCell]}>Date</Text>
      <View style={[styles.headerCell, styles.cashGroup]}>
        <Text style={styles.headerText}>Cash In</Text>
        <View style={styles.subHeaderRow}>
          <Text style={styles.subHeaderText}>Amt</Text>
          <Text style={styles.subHeaderText}>Fee</Text>
        </View>
      </View>
      <View style={[styles.headerCell, styles.cashGroup]}>
        <Text style={styles.headerText}>Cash Out</Text>
        <View style={styles.subHeaderRow}>
          <Text style={styles.subHeaderText}>Amt</Text>
          <Text style={styles.subHeaderText}>Fee</Text>
        </View>
      </View>
      <Text style={[styles.headerCell, styles.profitCell]}>Profit</Text>
      <Text style={[styles.headerCell, styles.balanceCell]}>Balance</Text>
    </Surface>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No transactions yet</Text>
      <Text style={styles.emptySubtext}>Add your first transaction to get started</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {renderHeader()}
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <TransactionRow
            transaction={item}
            index={index}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: theme.colors.primary,
    elevation: 2,
  },
  headerCell: {
    paddingHorizontal: 4,
  },
  headerText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  subHeaderText: {
    fontSize: 9,
    color: '#fff',
    fontStyle: 'italic',
  },
  indexCell: {
    width: 30,
  },
  dateCell: {
    width: 90,
  },
  cashGroup: {
    width: 70,
  },
  profitCell: {
    width: 70,
  },
  balanceCell: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
});
