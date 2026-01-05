/**
 * Navigation - Main Navigator
 *
 * Bottom tab navigator with 5 tabs.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../theme/colors';
import { fontFamily, fontSize } from '../theme/typography';
import { spacing, layout } from '../theme/spacing';
import { Icon } from '../components/common';

// Import screens
import HomeScreen from '../features/home/screens/HomeScreen';
import ActivityScreen from '../features/activity/screens/ActivityScreen';
import WorkoutScreen from '../features/workout/screens/WorkoutScreen';
import ChallengeScreen from '../features/challenge/screens/ChallengeScreen';
import ProfileScreen from '../features/profile/screens/ProfileScreen';
import SettingsScreen from '../features/profile/screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const ProfileStack = createStackNavigator();

// Tab icon mapping
const TAB_ICONS = {
    Home: { outline: 'home', filled: 'homeFilled' },
    Activity: { outline: 'activity', filled: 'activityFilled' },
    Workout: { outline: 'star', filled: 'starFilled' },
    Challenge: { outline: 'heart', filled: 'heartFilled' },
    Profile: { outline: 'user', filled: 'userFilled' },
};

// Tab icon component with dynamic active state
function TabIcon({ name, focused }) {
    const iconConfig = TAB_ICONS[name];
    const iconName = focused ? iconConfig.filled : iconConfig.outline;

    // If focused, show the big floating circle style
    if (focused) {
        return (
            <View style={styles.activeTabContainer}>
                <View style={styles.activeIconCircle}>
                    <Icon name={iconName} size={28} color={colors.text.inverse} />
                </View>
            </View>
        );
    }

    // Otherwise show standard inactive icon
    return (
        <View style={styles.iconContainer}>
            <Icon name={iconName} size={24} color={colors.text.muted} />
        </View>
    );
}

// Profile Stack Navigator
function ProfileStackNavigator() {
    return (
        <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
            <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} />
            <ProfileStack.Screen name="Settings" component={SettingsScreen} />
        </ProfileStack.Navigator>
    );
}

export default function MainNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
                tabBarShowLabel: false,
                tabBarStyle: styles.tabBar,
                tabBarItemStyle: styles.tabBarItem,
            })}
            initialRouteName="Home"
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Activity" component={ActivityScreen} />
            <Tab.Screen name="Workout" component={WorkoutScreen} />
            <Tab.Screen name="Challenge" component={ChallengeScreen} />
            <Tab.Screen name="Profile" component={ProfileStackNavigator} />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        height: 70, // Fixed height
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.background.primary,
        borderTopWidth: 0,
        elevation: 0,
        shadowOpacity: 0,
        paddingBottom: 0, // Reset default padding
    },
    tabBarItem: {
        height: 70, // Match bar height
        padding: 0,
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
    },
    activeTabContainer: {
        position: 'absolute',
        bottom: 20, // Float above
        alignItems: 'center',
        justifyContent: 'center',
    },
    activeIconCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.text.primary, // Black circle
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
});
