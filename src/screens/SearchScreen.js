import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import SearchForm from '../components/SearchForm';
export default function SearchScreen({ navigation }) {
  return <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
    <Text style={styles.title}>Find a place to eat</Text>
    <Text style={styles.subtitle}>Discover restaurants by city and food type.</Text>
    <SearchForm onSearch={(city, food) => navigation.navigate('Results', { city, food })}/>
    <Text style={styles.subtitle}>Example: Calgary and pizza</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({ content: { padding: 24, gap: 20, width: '100%', maxWidth: 600, alignSelf: 'center' }, title: { fontSize: 30, fontWeight: '700', color: '#35251e' }, subtitle: { fontSize: 16, color: '#6d625b' } });
