import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RestaurantPhoto from './RestaurantPhoto';
export default function RestaurantCard({ restaurant, onPress }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={styles.card}>
    <RestaurantPhoto uri={restaurant.image_url} style={styles.photo}/>
    <View style={styles.info}>
      <Text style={styles.name}>{restaurant.name}</Text>
      <Text>{restaurant.rating ?? 'Not rated'} · {restaurant.review_count ?? 0} reviews</Text>
      <Text>{restaurant.price || 'Price not listed'}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#9b3026" />
  </Pressable>;
}
const styles = StyleSheet.create({ card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: 'white', padding: 12, marginBottom: 12, borderRadius: 12, borderWidth: 1, borderColor: '#e8ded5' }, photo: { width: 88, height: 88 }, info: { flex: 1, gap: 5 }, name: { fontSize: 17, fontWeight: '700' } });
