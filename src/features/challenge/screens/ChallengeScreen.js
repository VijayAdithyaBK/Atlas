/**
 * Challenge Screen
 *
 * Shows challenges with activity tabs, weekly progress rings, and sleep quality.
 * Based on the Challenge UI design.
 */

import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Screen } from '../../../components/layout';
import { Card, Icon } from '../../../components/common';
import { ProgressRing, SleepBar } from '../../../components/charts';
import { colors } from '../../../theme/colors';
import { fontFamily, fontSize } from '../../../theme/typography';
import { spacing, borderRadius } from '../../../theme/spacing';

const ACTIVITY_TABS = [
    { id: 'running', label: 'Running', iconName: 'running' },
    { id: 'cycling', label: 'Cycling', iconName: 'cycling' },
    { id: 'swimming', label: 'Swimming', iconName: 'swimming' },
];

const DAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'ST', 'SU'];

// Mock weekly progress data
const WEEKLY_PROGRESS = [75, 80, 85, 90, 65, 40, 30];

// Mock sleep data
const SLEEP_SEGMENTS = [
    { type: 'deep', duration: 2 },
    { type: 'light', duration: 1 },
    { type: 'deep', duration: 1.5 },
    { type: 'awake', duration: 0.5 },
    { type: 'deep', duration: 2 },
    { type: 'light', duration: 1.5 },
];

export default function ChallengeScreen() {
    const [activeTab, setActiveTab] = useState('running');

    return (
        <Screen scroll={true} padded={true}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Challenge</Text>
                <View style={styles.headerIcon}>
                    <Icon name="clock" size={20} color={colors.text.primary} />
                </View>
            </View>

            {/* Activity Tabs */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.tabsContainer}
                contentContainerStyle={styles.tabsContent}
            >
                {ACTIVITY_TABS.map((tab) => (
                    <TouchableOpacity
                        key={tab.id}
                        style={[
                            styles.tab,
                            activeTab === tab.id && styles.tabActive,
                        ]}
                        onPress={() => setActiveTab(tab.id)}
                    >
                        <Icon
                            name={tab.iconName}
                            size={16}
                            color={activeTab === tab.id ? colors.text.primary : colors.text.secondary}
                        />
                        <Text
                            style={[
                                styles.tabLabel,
                                activeTab === tab.id && styles.tabLabelActive,
                            ]}
                        >
                            {tab.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Running Challenge (active) */}
            <Card variant="elevated" padding="lg" style={styles.challengeCard}>
                <View style={styles.challengeHeader}>
                    <Icon name="heartFilled" size={24} color={colors.rings.calories} />
                    <View style={styles.challengeInfo}>
                        <Text style={styles.challengeTitle}>Run for 20 Km</Text>
                        <Text style={styles.challengeSubtitle}>42 hours remaining</Text>
                    </View>
                    <Icon name="chevronDown" size={16} color={colors.text.muted} />
                </View>

                {/* Progress indicator */}
                <View style={styles.progressIndicator}>
                    <Text style={styles.progressLabel}>Past: 81 cm</Text>
                    <Text style={styles.progressArrow}>→</Text>
                    <Text style={styles.progressLabel}>Current: 86 cm</Text>
                </View>

                {/* Weekly Progress Rings */}
                <View style={styles.weeklyProgress}>
                    {DAYS.map((day, index) => (
                        <View key={day} style={styles.dayProgress}>
                            <ProgressRing
                                progress={WEEKLY_PROGRESS[index]}
                                size={36}
                                strokeWidth={4}
                                color={
                                    WEEKLY_PROGRESS[index] >= 80
                                        ? colors.status.success
                                        : WEEKLY_PROGRESS[index] >= 50
                                            ? colors.primary.yellow
                                            : colors.rings.calories
                                }
                            />
                            <Text style={styles.dayLabel}>{day}</Text>
                        </View>
                    ))}
                </View>
            </Card>

            <Card variant="elevated" padding="lg" style={styles.sleepCard}>
                <View style={styles.sleepHeader}>
                    <View style={styles.sleepTitleRow}>
                        <Icon name="moon" size={24} color={colors.primary.cyan} />
                        <View>
                            <Text style={styles.sleepTitle}>Sleep Quality</Text>
                            <Text style={styles.sleepSubtitle}>Last 8 days</Text>
                        </View>
                    </View>
                    <Icon name="chevronDown" size={16} color={colors.text.muted} />
                </View>

                <View style={styles.sleepStats}>
                    <Text style={styles.sleepLabel}>Today</Text>
                    <Text style={styles.sleepValue}>6,5/8hr</Text>
                </View>

                <SleepBar
                    segments={SLEEP_SEGMENTS}
                    height={20}
                    startLabel="10pm"
                    endLabel="6:30AM"
                    style={styles.sleepBar}
                />
            </Card>
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    title: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h2,
        color: colors.text.primary,
    },
    headerIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.background.tertiary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabsContainer: {
        marginBottom: spacing.lg,
        flexGrow: 0,
    },
    tabsContent: {
        gap: spacing.sm,
    },
    tab: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.lg,
        borderRadius: borderRadius.full,
        backgroundColor: colors.background.tertiary,
        gap: spacing.sm,
    },
    tabActive: {
        backgroundColor: colors.primary.cyan,
    },
    tabIcon: {
        fontSize: 16,
    },
    tabLabel: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body2,
        color: colors.text.secondary,
    },
    tabLabelActive: {
        color: colors.text.primary,
    },
    challengeCard: {
        marginBottom: spacing.lg,
    },
    challengeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    challengeIcon: {
        fontSize: 24,
        marginRight: spacing.md,
    },
    challengeInfo: {
        flex: 1,
    },
    challengeTitle: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h5,
        color: colors.text.primary,
    },
    challengeSubtitle: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
    },
    expandIcon: {
        fontSize: 12,
        color: colors.text.muted,
    },
    progressIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.md,
        marginBottom: spacing.lg,
        paddingVertical: spacing.sm,
        backgroundColor: colors.background.tertiary,
        borderRadius: borderRadius.md,
    },
    progressLabel: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.secondary,
    },
    progressArrow: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body2,
        color: colors.text.primary,
    },
    weeklyProgress: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dayProgress: {
        alignItems: 'center',
        gap: spacing.xs,
    },
    dayLabel: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.small,
        color: colors.text.muted,
    },
    sleepCard: {},
    sleepHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: spacing.lg,
    },
    sleepTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    sleepIcon: {
        fontSize: 24,
    },
    sleepTitle: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h5,
        color: colors.text.primary,
    },
    sleepSubtitle: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.text.muted,
    },
    sleepStats: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.md,
    },
    sleepLabel: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body2,
        color: colors.text.secondary,
    },
    sleepValue: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.body1,
        color: colors.text.primary,
    },
    sleepBar: {
        marginTop: spacing.sm,
    },
});
