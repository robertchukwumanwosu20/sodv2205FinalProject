import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
export default function SearchForm({ onSearch }) {
  const [city, setCity] = useState('');
  const [food, setFood] = useState('');
  const [error, setError] = useState('');
  function submit() {
    if (!city.trim() || !food.trim()) { setError('Enter both a city and food type.'); return; }
    setError('');
    onSearch(city.trim(), food.trim());
  }
  return <View style={styles.form}>
    <Text style={styles.label}>City</Text>
    <TextInput style={styles.input} value={city} onChangeText={setCity} placeholder="Enter a city" accessibilityLabel="City" />
    <Text style={styles.label}>Food type</Text>
    <TextInput style={styles.input} value={food} onChangeText={setFood} placeholder="Enter a food type" accessibilityLabel="Food type" onSubmitEditing={submit} />
    {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
    <Pressable accessibilityRole="button" onPress={submit} style={styles.button}><Ionicons name="search" size={20} color="white"/><Text style={styles.buttonText}>Search restaurants</Text></Pressable>
  </View>;
}
const styles = StyleSheet.create({ form: { gap: 12 }, label: { fontSize: 16, fontWeight: '600' }, input: { backgroundColor: 'white', borderWidth: 1, borderColor: '#bcb4ad', borderRadius: 10, padding: 14, fontSize: 16 }, error: { color: '#a32121' }, button: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: '#9b3026', padding: 16, borderRadius: 10, marginTop: 8 }, buttonText: { color: 'white', fontWeight: '600', fontSize: 16 } });
