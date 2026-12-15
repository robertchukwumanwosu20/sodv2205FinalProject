import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SearchScreen from './src/screens/SearchScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import DetailsScreen from './src/screens/DetailsScreen';
const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerTintColor: '#9b3026', contentStyle: { backgroundColor: '#fffaf5' } }}>
          <Stack.Screen name="Search" component={SearchScreen} options={{ title: 'BiteFinder' }} />
          <Stack.Screen name="Results" component={ResultsScreen} options={{ title: 'Restaurants' }} />
          <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Restaurant details' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
