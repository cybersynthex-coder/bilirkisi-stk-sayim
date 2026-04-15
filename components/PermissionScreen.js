import React from 'react';
import { View, Text, Button, StyleSheet, SafeAreaView } from 'react-native';

export default function PermissionScreen({ requestPermission }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <Text>Kamera izni gerekiyor</Text>
        <Button title="İzin Ver" onPress={requestPermission} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8fafc' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
