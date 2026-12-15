import React from 'react';
import { View, Text, ActivityIndicator, Button, StyleSheet } from 'react-native';
export default function RequestStatus({ loading, error, retry, emptyMessage }) {
  return <View style={styles.container}>
    {loading ? <><ActivityIndicator size="large" color="#9b3026"/><Text>Loading restaurants…</Text></> : <Text accessibilityRole="alert">{error || emptyMessage}</Text>}
    {!loading && !!error && <Button title="Retry" onPress={retry} color="#9b3026" />}
  </View>;
}
const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 } });
