/**
 * Navigation - Root Navigator
 *
 * Main navigation structure with auth/main split.
 */

import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../store/context';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';
import { colors } from '../theme/colors';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

const RootStack = createStackNavigator();

/**
 * Loading Screen Component
 */
function LoadingScreen() {
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary.cyan} />
        </View>
    );
}

/**
 * RootNavigator Component
 */
export default function RootNavigator() {
    const { isAuthenticated, isLoading, initialize } = useAuth();

    useEffect(() => {
        initialize();
    }, [initialize]);

    if (isLoading) {
        return <LoadingScreen />;
    }

    return (
        <NavigationContainer>
            <RootStack.Navigator screenOptions={{ headerShown: false }}>
                {isAuthenticated ? (
                    <RootStack.Screen name="Main" component={MainNavigator} />
                ) : (
                    <RootStack.Screen name="Auth" component={AuthNavigator} />
                )}
            </RootStack.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background.primary,
    },
});
