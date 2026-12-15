import React, { useCallback, useState } from 'react';
import { ScrollView, Text, Pressable, StyleSheet, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useApiData from '../hooks/useApiData';
import { getRestaurant } from '../services/restaurantApi';
import RestaurantPhoto from '../components/RestaurantPhoto';
import RequestStatus from '../components/RequestStatus';
export default function DetailsScreen({ route }) {
  const { id } = route.params;
  const load = useCallback(signal => getRestaurant(id, signal), [id]);
  const state = useApiData(load);
  const [linkError, setLinkError] = useState('');
  if (state.loading || state.error || !state.data) return <RequestStatus {...state} emptyMessage="Restaurant details unavailable."/>;
  const business = state.data;
  async function openYelp() {
    try { await Linking.openURL(business.url); } catch { setLinkError('Unable to open Yelp.'); }
  }
  return <SafeAreaView edges={['bottom']} style={{ flex: 1 }}><ScrollView contentContainerStyle={styles.content}>
    <RestaurantPhoto uri={business.image_url} style={styles.photo}/>
    <Text style={styles.title}>{business.name}</Text>
    <Text>{business.categories?.map(category => category.title).join(', ') || 'Category not listed'}</Text>
    <Text>{business.rating ?? 'Not rated'} · {business.review_count ?? 0} reviews · {business.price || 'Price not listed'}</Text>
    <Text style={styles.label}>Address</Text><Text>{business.location?.display_address?.join(', ') || 'No address listed'}</Text>
    <Text style={styles.label}>Phone</Text><Text>{business.display_phone || 'No phone listed'}</Text>
    {!!business.url && <Pressable accessibilityRole="link" style={styles.button} onPress={openYelp}><Text style={styles.buttonText}>View on Yelp</Text></Pressable>}
    {!!linkError && <Text accessibilityRole="alert">{linkError}</Text>}
    <Text style={styles.credit}>Restaurant data provided by Yelp</Text>
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ content: { padding: 20, gap: 12, width: '100%', maxWidth: 700, alignSelf: 'center' }, photo: { width: '100%', aspectRatio: 1.7 }, title: { fontSize: 28, fontWeight: '700' }, label: { fontSize: 17, fontWeight: '600', marginTop: 8 }, button: { backgroundColor: '#9b3026', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 12 }, buttonText: { color: 'white', fontWeight: '700' }, credit: { textAlign: 'center', color: '#62574e' } });
