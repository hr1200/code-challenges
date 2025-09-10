import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import CourtListScreen from './src/Screens/CourtListScreen';
import CourtDetailScreen from './src/Screens/CourtDetailScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="CourtList"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#2E8B57',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen
            name="CourtList"
            component={CourtListScreen}
            options={{
              title: 'Tennis Courts',
            }}
          />
          <Stack.Screen
            name="CourtDetail"
            component={CourtDetailScreen}
            options={{
              title: 'Court Details',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
