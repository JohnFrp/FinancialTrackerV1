import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, RefreshControl, Dimensions } from 'react-native';
import { Text, Card, Surface, Button, useTheme, Avatar, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTransactions } from '../context/TransactionContext';
import { formatCurrency, getProfitColor } from '../utils/formatters';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }) {
  const { summary, refreshTransactions } = useTransactions();
  const [refreshing, setRefreshing] = useState(false);
  const theme = useTheme();

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshTransactions();
    setRefreshing(false);
  };

  const balanceColor = getProfitColor(summary.currentBalance, theme);
  const profitColor = getProfitColor(summary.netProfit, theme);

  const StatCard = ({ icon, title, value, color, trend, iconBg }) => (
    <Card style={styles.statCard} mode="elevated">
      <Card.Content style={styles.statCardContent}>
        <View style={styles.statHeader}>
          <Avatar.Icon 
            size={48} 
            icon={icon} 
            style={[styles.statIcon, { backgroundColor: iconBg }]}
            color={color}
          />
          {trend && (
            <View style={[styles.trendBadge, { backgroundColor: trend > 0 ? '#D1FAE5' : '#FEE2E2' }]}>
              <Icon 
                name={trend > 0 ? 'trending-up' : 'trending-down'} 
                size={14} 
                color={trend > 0 ? '#10B981' : '#EF4444'} 
              />
              <Text style={[styles.trendText, { color: trend > 0 ? '#10B981' : '#EF4444' }]}>
                {Math.abs(trend)}%
              </Text>
            </View>
          )}
        </View>
        <Text style={styles.statTitle}>{title}</Text>
        <Text style={[styles.statValue, { color }]}>{formatCurrency(value)}</Text>
      </Card.Content>
    </Card>
  );

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[theme.colors.primary]} />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Balance Card */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.primaryContainer]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroCard}
      >
        <View style={styles.heroHeader}>
          <View>
            <Text style={styles.heroLabel}>Total Balance</Text>
            <Text style={styles.heroBalance}>
              {formatCurrency(summary.currentBalance || 0)}
            </Text>
          </View>
          <IconButton
            icon="wallet"
            size={32}
            iconColor="#FFFFFF"
            style={styles.walletIcon}
          />
        </View>
        
        <View style={styles.heroFooter}>
          <View style={styles.heroStat}>
            <Icon name="arrow-up-circle" size={20} color="#34D399" />
            <Text style={styles.heroStatText}>
              {formatCurrency(summary.totalCashIn || 0)}
            </Text>
          </View>
          <View style={styles.heroStat}>
            <Icon name="arrow-down-circle" size={20} color="#F87171" />
            <Text style={styles.heroStatText}>
              {formatCurrency(summary.totalCashOut || 0)}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Button
          mode="contained"
          icon="plus-circle"
          onPress={() => navigation.navigate('Add')}
          style={styles.primaryAction}
          contentStyle={styles.actionContent}
        >
          Add Transaction
        </Button>
        <Button
          mode="outlined"
          icon="history"
          onPress={() => navigation.navigate('Transactions')}
          style={styles.secondaryAction}
          contentStyle={styles.actionContent}
        >
          View All
        </Button>
      </View>

      {/* Statistics Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          icon="trending-up"
          title="Net Profit"
          value={summary.netProfit || 0}
          color={profitColor}
          iconBg="#D1FAE5"
        />
        <StatCard
          icon="credit-card"
          title="Total Fees"
          value={summary.totalFees || 0}
          color={theme.colors.warning}
          iconBg="#FEF3C7"
        />
      </View>

      {/* Transaction Summary */}
      <Surface style={styles.summaryCard} elevation={1}>
        <View style={styles.summaryHeader}>
          <Icon name="chart-line" size={24} color={theme.colors.primary} />
          <Text style={styles.summaryTitle}>Transaction Summary</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Transactions</Text>
          <Text style={styles.summaryValue}>{summary.transactionCount || 0}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Cash In Fees</Text>
          <Text style={styles.summaryValue}>
            {formatCurrency(summary.totalCashInFees || 0)}
          </Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Cash Out Fees</Text>
          <Text style={styles.summaryValue}>
            {formatCurrency(summary.totalCashOutFees || 0)}
          </Text>
        </View>
      </Surface>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  heroCard: {
    margin: 16,
    padding: 24,
    borderRadius: 24,
    elevation: 8,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  heroLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
    marginBottom: 8,
  },
  heroBalance: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  walletIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  heroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  heroStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroStatText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  primaryAction: {
    flex: 1,
    borderRadius: 12,
  },
  secondaryAction: {
    flex: 1,
    borderRadius: 12,
  },
  actionContent: {
    paddingVertical: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
  },
  statCardContent: {
    padding: 16,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIcon: {
    backgroundColor: '#E0E7FF',
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  trendText: {
    fontSize: 11,
    fontWeight: '600',
  },
  statTitle: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  summaryCard: {
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  bottomPadding: {
    height: 24,
  },
});
