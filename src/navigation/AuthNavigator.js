/**
 * Navigation - Auth Navigator
 *
 * Stack navigator for authentication flow.
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Import screens (will be created)
import OnboardingScreen from '../features/auth/screens/OnboardingScreen';
import SignInScreen from '../features/auth/screens/SignInScreen';

const AuthStack = createStackNavigator();

export default function AuthNavigator() {
    return (
        <AuthStack.Navigator
            screenOptions={{
                headerShown: false,
                cardStyle: { backgroundColor: '#FFFFFF' },
            }}
            initialRouteName="Onboarding"
        >
            <AuthStack.Screen name="Onboarding" component={OnboardingScreen} />
            <AuthStack.Screen name="SignIn" component={SignInScreen} />
        </AuthStack.Navigator>
    );
}
