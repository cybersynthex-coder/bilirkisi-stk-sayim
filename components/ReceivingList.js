import React from 'react';
import { View, FlatList, Text, StyleSheet, ScrollView } from 'react-native';

const placeholderItems = [
  { id: '1', code: 'BEDSS-001', reyonName: 'Reyon A', quantity: 12, status: 'UNLOADING' },
  { id: '2', code: 'BEDSS-002', reyonName: 'Reyon B', quantity: 8, status: 'COMPLETED' },
  { id: '3', code: 'BEDSS-003', reyonName: 'Reyon C', quantity: 25, status: 'OVERDUE' },
];

export default function ReceivingList({ stockList }) {
  return (
    <ScrollView style={styles.listContainer}>
      <FlatList
        data={stockList.length > 0 ? stockList : placeholderItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listCard}>
            <View style={styles.leftContent}>
              <Text style={styles.tracking}>{item.code}</Text>
              <Text style={styles.reyon}>{item.reyonName}</Text>
            </View>
            <View style={styles.rightContent}>
              <Text style={styles.quantity}>x{item.quantity}</Text>
              <View style={[
                styles.statusBadge,
                item.status === 'COMPLETED' && styles.completed,
                item.status === 'UNLOADING' && styles.unloading,
                item.status === 'OVERDUE' && styles.overdue,
              ]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  listContainer: { flex: 1 },
  listCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 18,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 4,
  },
  leftContent: { flex: 1 },
  tracking: { fontSize: 16, fontWeight: '600', color: '#1e2937' },
  reyon: { fontSize: 14, color: '#64748b', marginTop: 4 },
  rightContent: { alignItems: 'flex-end' },
  quantity: { fontSize: 20, fontWeight: 'bold', color: '#1e40af' },
  statusBadge: { paddingHorizontal: 14, paddingVertical: 4, borderRadius: 20, marginTop: 8 },
  completed: { backgroundColor: '#22c55e' },
  unloading: { backgroundColor: '#a855f7' },
  overdue: { backgroundColor: '#f59e0b' },
  statusText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});
