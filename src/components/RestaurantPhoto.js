import React, { useState } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
export default function RestaurantPhoto({ uri, style }) {
  const [failedUri, setFailedUri] = useState(null);
  return <View style={[styles.frame, style]}>
    {uri && failedUri !== uri ? <Image source={{ uri }} style={StyleSheet.absoluteFill} resizeMode="cover" onError={() => setFailedUri(uri)} accessibilityLabel="Restaurant photo" /> : <Ionicons name="restaurant-outline" size={30} color="#786e65" style={styles.icon} />}
  </View>;
}
const styles = StyleSheet.create({ frame: { position: 'relative', backgroundColor: '#eee5dc', borderRadius: 10, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }, icon: { position: 'absolute' } });
