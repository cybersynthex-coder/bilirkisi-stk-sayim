import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function BottomNav({ mode, setMode }) {
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity style={styles.navItem} onPress={() => setMode('receiving')}>
        <Text style={mode === 'receiving' ? styles.navTextActive : styles.navText}>Receiving</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => setMode('manager')}>
        <Text style={mode === 'manager' ? styles.navTextActive : styles.navText}>Reyonlar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => setMode('list')}>
        <Text style={mode === 'list' ? styles.navTextActive : styles.navText}>Kayıtlar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingVertical: 12,
    justifyContent: 'space-around',
  },
  navItem: { alignItems: 'center' },
  navText: { fontSize: 13, color: '#64748b' },
  navTextActive: { fontSize: 13, color: '#7c3aed', fontWeight: '600' },
});
