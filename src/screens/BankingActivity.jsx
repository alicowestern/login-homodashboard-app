import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BankingActivity() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Banking Activity</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
});
