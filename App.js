import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SignUpScreen from './src/screens/SignUpScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import BankingActivity from './src/screens/BankingActivity';
import IdeasActivity from './src/screens/IdeasActivity';
import AddActivity from './src/screens/AddActivity';
import LinksActivity from './src/screens/LinksActivity';
import WifiActivity from './src/screens/WifiActivity';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Banking" component={BankingActivity} />
        <Stack.Screen name="Ideas" component={IdeasActivity} />
        <Stack.Screen name="Add" component={AddActivity} />
        <Stack.Screen name="Links" component={LinksActivity} />
        <Stack.Screen name="Wifi" component={WifiActivity} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
