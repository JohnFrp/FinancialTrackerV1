import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, IconButton, Divider } from 'react-native-paper';
import { Swipeable } from 'react-native-gesture-handler';
import { formatCurrency, formatDate, getProfitColor } from '../utils/formatters';
import { theme } from '../constants/theme';

export default function TransactionRow({ 
  transaction, 
  index, 
  onEdit, 
  onDelete 
}) {
  const renderRightActions = () => (
    <View style={styles.actionButtons}>
      <IconButton
        icon="pencil"
        iconColor="#fff"
        containerColor={theme.colors.primary}
        onPress={() => onEdit(transaction)}
        size={20}
      />
      <IconButton
        icon="delete"
        iconColor="#fff"
        containerColor={theme.colors.error}
        onPress={() => onDelete(transaction.id)}
        size={20}
      />
    </View>
  );

  const profitColor = getProfitColor(transaction.totalProfit, theme);
  const balanceColor = getProfitColor(transaction.totalBalance, theme);

  return (
    <>
      <Swipeable renderRightActions={renderRightActions}>
        <TouchableOpacity 
          style={styles.row}
          onPress={() => onEdit(transaction)}
          activeOpacity={0.7}
        >
          <Text style={[styles.cell, styles.indexCell]} numberOfLines={1}>
            {index + 1}
          </Text>
          
          <Text style={[styles.cell, styles.dateCell]} numberOfLines={2}>
            {formatDate(transaction.date)}
          </Text>
          
          <View style={[styles.cell, styles.cashGroup]}>
            <Text style={styles.subCell} numberOfLines={1} ellipsizeMode="tail">
              {formatCurrency(transaction.cashIn.amount)}
            </Text>
            <Text style={[styles.subCell, styles.feeText]} numberOfLines={1} ellipsizeMode="tail">
              {formatCurrency(transaction.cashIn.fees)}
            </Text>
          </View>
          
          <View style={[styles.cell, styles.cashGroup]}>
            <Text style={styles.subCell} numberOfLines={1} ellipsizeMode="tail">
              {formatCurrency(transaction.cashOut.amount)}
            </Text>
            <Text style={[styles.subCell, styles.feeText]} numberOfLines={1} ellipsizeMode="tail">
              {formatCurrency(transaction.cashOut.fees)}
            </Text>
          </View>
          
          <Text 
            style={[styles.cell, styles.profitCell, { color: profitColor }]} 
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {formatCurrency(transaction.totalProfit)}
          </Text>
          
          <Text 
            style={[styles.cell, styles.balanceCell, { color: balanceColor }]} 
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {formatCurrency(transaction.totalBalance)}
          </Text>
        </TouchableOpacity>
      </Swipeable>
      <Divider />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    alignItems: 'center',
    minHeight: 60,
  },
  cell: {
    fontSize: 12,
    paddingHorizontal: 4,
  },
  indexCell: {
    width: 35,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  dateCell: {
    width: 90,
    fontSize: 10,
    lineHeight: 14,
  },
  cashGroup: {
    width: 75,
    justifyContent: 'center',
  },
  subCell: {
    fontSize: 11,
    textAlign: 'right',
    marginVertical: 2,
  },
  feeText: {
    color: '#666',
    fontStyle: 'italic',
    fontSize: 9,
  },
  profitCell: {
    width: 75,
    textAlign: 'right',
    fontWeight: 'bold',
    fontSize: 12,
  },
  balanceCell: {
    flex: 1,
    textAlign: 'right',
    fontWeight: 'bold',
    fontSize: 13,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    justifyContent: 'flex-end',
  },
});
