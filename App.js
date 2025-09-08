import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import RecordScreen from './screens/RecordScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Головна' }} />
        <Stack.Screen name="Record" component={RecordScreen} options={{ title: 'Запис' }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Профіль' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}