import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function ScanButton({ onPress }) {
  return (
    <TouchableOpacity style={styles.floatingScan} onPress={onPress}>
      <Text style={styles.scanText}>SCAN</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  floatingScan: {
    position: 'absolute',
    bottom: 100,
    right: 24,
    backgroundColor: '#7c3aed',
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
  },
  scanText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
