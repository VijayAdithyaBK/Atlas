/**
 * Atlas - Fitness Tracking Mobile Application
 *
 * Production-grade React Native app for fitness tracking.
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, View, Text } from 'react-native';

// Providers
import { AuthProvider, ActivityProvider, SettingsProvider } from './src/store/context';

// Navigation
import { RootNavigator } from './src/navigation';

// DEBUG: Simple test component to verify rendering works
function TestScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#FFCDD2', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#1A1A1A' }}>🏃 Atlas</Text>
      <Text style={{ fontSize: 18, color: '#666666', marginTop: 10 }}>Fitness Tracker</Text>
    </View>
  );
}

export default function App() {
  // DEBUG: Temporarily use TestScreen to verify basic rendering
  const DEBUG_MODE = false;

  if (DEBUG_MODE) {
    return (
      <GestureHandlerRootView style={styles.container}>
        <SafeAreaProvider>
          <TestScreen />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <AuthProvider>
          <ActivityProvider>
            <SettingsProvider>
              <RootNavigator />
            </SettingsProvider>
          </ActivityProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
