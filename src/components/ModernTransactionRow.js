import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Surface, IconButton, useTheme } from 'react-native-paper';
import { Swipeable } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { formatCurrency, formatDate, getProfitColor } from '../utils/formatters';

export default function ModernTransactionRow({ transaction, index, onEdit, onDelete }) {
  const theme = useTheme();
  
  const renderRightActions = () => (
    <View style={styles.swipeActions}>
      <TouchableOpacity
        style={[styles.swipeButton, { backgroundColor: theme.colors.primary }]}
        onPress={() => onEdit(transaction)}
      >
        <Icon name="pencil" size={22} color="#FFFFFF" />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.swipeButton, { backgroundColor: theme.colors.error }]}
        onPress={() => onDelete(transaction.id)}
      >
        <Icon name="delete" size={22} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );

  const profitColor = getProfitColor(transaction.totalProfit, theme);

  return (
    <Swipeable renderRightActions={renderRightActions}>
      <TouchableOpacity onPress={() => onEdit(transaction)} activeOpacity={0.7}>
        <Surface style={styles.card} elevation={1}>
          <View style={styles.cardHeader}>
            <View style={styles.headerLeft}>
              <View style={[
                styles.indexBadge,
                { backgroundColor: profitColor + '20' }
              ]}>
                <Text style={[styles.indexText, { color: profitColor }]}>
                  #{index + 1}
                </Text>
              </View>
              <View>
                <Text style={styles.dateText}>{formatDate(transaction.date)}</Text>
                <Text style={styles.timeText}>
                  {new Date(transaction.date).toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </Text>
              </View>
            </View>
            
            <View style={[
              styles.profitBadge,
              { backgroundColor: transaction.totalProfit >= 0 ? '#D1FAE5' : '#FEE2E2' }
            ]}>
              <Icon 
                name={transaction.totalProfit >= 0 ? 'arrow-up' : 'arrow-down'} 
                size={16} 
                color={profitColor} 
              />
              <Text style={[styles.profitText, { color: profitColor }]}>
                {formatCurrency(Math.abs(transaction.totalProfit))}
              </Text>
            </View>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.amountRow}>
              <View style={styles.amountItem}>
                <View style={styles.amountLabel}>
                  <Icon name="arrow-up-circle" size={18} color={theme.colors.success} />
                  <Text style={styles.amountLabelText}>Cash In</Text>
                </View>
                <Text style={styles.amountValue}>
                  {formatCurrency(transaction.cashIn.amount)}
                </Text>
                {transaction.cashIn.fees > 0 && (
                  <Text style={styles.feeText}>
                    Fee: {formatCurrency(transaction.cashIn.fees)}
                  </Text>
                )}
              </View>

              <View style={styles.divider} />

              <View style={styles.amountItem}>
                <View style={styles.amountLabel}>
                  <Icon name="arrow-down-circle" size={18} color={theme.colors.error} />
                  <Text style={styles.amountLabelText}>Cash Out</Text>
                </View>
                <Text style={styles.amountValue}>
                  {formatCurrency(transaction.cashOut.amount)}
                </Text>
                {transaction.cashOut.fees > 0 && (
                  <Text style={styles.feeText}>
                    Fee: {formatCurrency(transaction.cashOut.fees)}
                  </Text>
                )}
              </View>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.balanceLabel}>Balance</Text>
            <Text style={[styles.balanceValue, { color: getProfitColor(transaction.totalBalance, theme) }]}>
              {formatCurrency(transaction.totalBalance)}
            </Text>
          </View>
        </Surface>
      </TouchableOpacity>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  indexBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  timeText: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  profitBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  profitText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  cardBody: {
    marginBottom: 16,
  },
  amountRow: {
    flexDirection: 'row',
    gap: 16,
  },
  amountItem: {
    flex: 1,
  },
  amountLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  amountLabelText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  amountValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  feeText: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 4,
  },
  divider: {
    width: 1,
    backgroundColor: '#E2E8F0',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  balanceLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  balanceValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  swipeActions: {
    flexDirection: 'row',
    marginVertical: 6,
    marginRight: 16,
  },
  swipeButton: {
    width: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    marginLeft: 8,
  },
});
