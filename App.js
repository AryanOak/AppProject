import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import TwinkleScreen from './screens/TwinkleScreen';

const Tab = createBottomTabNavigator();

const theme = {
  colors: {
    primary: '#6366f1',
    accent: '#818cf8',
    background: '#1a1a1a',
    surface: '#2a2a2a',
    error: '#ef4444',
    text: '#ffffff',
    disabled: '#666666',
    placeholder: '#999999',
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={{
              tabBarActiveTintColor: '#6366f1',
              tabBarInactiveTintColor: '#666666',
              headerShown: false,
              tabBarStyle: {
                display: 'none',
              },
              tabBarLabelStyle: {
                fontSize: 12,
                marginBottom: 5,
              },
            }}
          >
            <Tab.Screen
              name="Home"
              component={HomeScreen}
              options={{
                tabBarLabel: 'Home',
              }}
            />
            <Tab.Screen
              name="Twinkle"
              component={TwinkleScreen}
              options={{
                tabBarLabel: 'Twinkle',
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
