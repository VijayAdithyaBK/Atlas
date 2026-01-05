/**
 * Profile Screen
 *
 * User profile with avatar, stats summary, and settings access.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Screen } from '../../../components/layout';
import { Card, Icon } from '../../../components/common';
import { ProgressRing } from '../../../components/charts';
import { colors } from '../../../theme/colors';
import { fontFamily, fontSize } from '../../../theme/typography';
import { spacing, borderRadius } from '../../../theme/spacing';
import { useAuth, useActivity } from '../../../store/context';

export default function ProfileScreen({ navigation }) {
    const { user, logout } = useAuth();
    const { today, getProgress } = useActivity();
    const progress = getProgress();

    const handleSettings = () => {
        navigation.navigate('Settings');
    };

    const handleLogout = async () => {
        await logout();
    };

    return (
        <Screen scroll={true} padded={true}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>
                            {user?.name?.charAt(0) || 'J'}
                        </Text>
                    </View>
                    <View style={styles.userInfo}>
                        <Text style={styles.greeting}>Hi, {user?.name || 'Joseph'}</Text>
                        <Text style={styles.subtitle}>Good Morning</Text>
                    </View>
                </View>
                <View style={styles.headerActions}>
                    <TouchableOpacity style={styles.iconButton}>
                        <Icon name="bell" size={20} color={colors.text.primary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <Icon name="expand" size={18} color={colors.text.primary} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Progress Overview */}
            <Card variant="elevated" padding="lg" style={styles.progressCard}>
                <Text style={styles.sectionTitle}>Progress</Text>
                <View style={styles.progressContent}>
                    <ProgressRing
                        progress={Math.round((progress.calories + progress.steps + progress.moving) / 3)}
                        size={120}
                        strokeWidth={12}
                        color={colors.primary.cyan}
                        showValue={true}
                    />
                    <View style={styles.progressStats}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{Math.round(today.calories)}</Text>
                            <Text style={styles.statLabel}>Calories</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{today.steps.toLocaleString()}</Text>
                            <Text style={styles.statLabel}>Steps</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{today.movingMinutes}</Text>
                            <Text style={styles.statLabel}>Minutes</Text>
                        </View>
                    </View>
                </View>
            </Card>

            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton} onPress={handleSettings}>
                    <View style={styles.actionIconContainer}>
                        <Icon name="settings" size={20} color={colors.text.primary} />
                    </View>
                    <Text style={styles.actionText}>Settings</Text>
                    <Icon name="chevronRight" size={20} color={colors.text.muted} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <View style={styles.actionIconContainer}>
                        <Icon name="chart" size={20} color={colors.text.primary} />
                    </View>
                    <Text style={styles.actionText}>Weekly Report</Text>
                    <Icon name="chevronRight" size={20} color={colors.text.muted} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <View style={styles.actionIconContainer}>
                        <Icon name="target" size={20} color={colors.text.primary} />
                    </View>
                    <Text style={styles.actionText}>Goals</Text>
                    <Icon name="chevronRight" size={20} color={colors.text.muted} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                    <View style={styles.actionIconContainer}>
                        <Icon name="trophy" size={20} color={colors.text.primary} />
                    </View>
                    <Text style={styles.actionText}>Achievements</Text>
                    <Icon name="chevronRight" size={20} color={colors.text.muted} />
                </TouchableOpacity>
            </View>

            {/* Logout Button */}
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutText}>Sign Out</Text>
            </TouchableOpacity>
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.primary.cyan,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    avatarText: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h3,
        color: colors.text.primary,
    },
    userInfo: {},
    greeting: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h4,
        color: colors.text.primary,
    },
    subtitle: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
    },
    headerActions: {
        flexDirection: 'row',
        gap: spacing.sm,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.background.tertiary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressCard: {
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h4,
        color: colors.text.primary,
        marginBottom: spacing.lg,
    },
    progressContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    progressStats: {
        flex: 1,
        marginLeft: spacing.xl,
        gap: spacing.md,
    },
    statItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
    },
    statValue: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h4,
        color: colors.text.primary,
    },
    statLabel: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
    },
    actions: {
        gap: spacing.md,
        marginBottom: spacing.xl,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background.card,
        padding: spacing.lg,
        borderRadius: borderRadius.lg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    actionIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: colors.background.tertiary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    actionText: {
        flex: 1,
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body1,
        color: colors.text.primary,
    },
    logoutButton: {
        alignItems: 'center',
        paddingVertical: spacing.lg,
        marginTop: spacing.md,
    },
    logoutText: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body1,
        color: colors.status.error,
    },
});
