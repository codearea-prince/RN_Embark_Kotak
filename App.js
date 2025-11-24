import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import TabsNavigator from './App/TabsNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <TabsNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
