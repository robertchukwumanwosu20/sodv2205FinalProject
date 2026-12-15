import React, { useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import useApiData from '../hooks/useApiData';
import { searchRestaurants } from '../services/restaurantApi';
import RestaurantCard from '../components/RestaurantCard';
import RequestStatus from '../components/RequestStatus';
export default function ResultsScreen({ route, navigation }) {
  const { city, food } = route.params;
  const load = useCallback(signal => searchRestaurants(city, food, signal), [city, food]);
  const state = useApiData(load);
  return <View style={styles.screen}>
    <Text style={styles.title}>{food} in {city}</Text>
    {state.loading || state.error || !state.data?.length ? <RequestStatus {...state} emptyMessage="No restaurants found. Go back and try another search."/> : <FlatList data={state.data} keyExtractor={item => item.id} renderItem={({ item }) => <RestaurantCard restaurant={item} onPress={() => navigation.navigate('Details', { id: item.id })}/>} ListFooterComponent={<Text style={styles.credit}>Restaurant data provided by Yelp</Text>} />}
  </View>;
}
const styles = StyleSheet.create({ screen: { flex: 1, padding: 16 }, title: { fontSize: 24, fontWeight: '700', marginBottom: 16 }, credit: { textAlign: 'center', color: '#62574e', padding: 12 } });
