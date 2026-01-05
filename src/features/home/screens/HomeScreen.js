/**
 * Home Screen
 *
 * Main dashboard with progress rings and quick metrics.
 * Based on the "Hi, Joseph" dashboard design.
 */

import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Screen, Header } from '../../../components/layout';
import { Card, Icon } from '../../../components/common';
import { MultiRing } from '../../../components/charts';
import { MetricPill } from '../../../components/metrics';
import { colors } from '../../../theme/colors';
import { fontFamily, fontSize } from '../../../theme/typography';
import { spacing } from '../../../theme/spacing';
import { useAuth, useActivity } from '../../../store/context';

export default function HomeScreen() {
    const { user } = useAuth();
    const { today, getProgress } = useActivity();
    const progress = getProgress();

    // Ring data for MultiRing component
    const rings = useMemo(() => [
        { id: 'calories', type: 'calories', progress: progress.calories, color: colors.rings.calories },
        { id: 'steps', type: 'steps', progress: progress.steps, color: colors.rings.steps },
        { id: 'moving', type: 'moving', progress: progress.moving, color: colors.rings.moving },
        { id: 'standing', type: 'standing', progress: progress.standing, color: colors.rings.standing },
    ], [progress]);

    return (
        <Screen scroll={true} padded={true}>
            {/* Header with greeting */}
            <View style={styles.headerContainer}>
                <View style={styles.avatarContainer}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>
                            {user?.name?.charAt(0) || 'J'}
                        </Text>
                    </View>
                </View>
                <View style={styles.greeting}>
                    <Text style={styles.greetingText}>Good morning</Text>
                    <Text style={styles.userName}>Hi, {user?.name || 'Joseph'}</Text>
                </View>
                <View style={styles.headerActions}>
                    <View style={styles.notificationBadge}>
                        <Icon name="bell" size={20} color={colors.text.primary} />
                    </View>
                    <View style={styles.expandIcon}>
                        <Icon name="expand" size={18} color={colors.text.primary} />
                    </View>
                </View>
            </View>

            {/* Progress Section */}
            <Card variant="elevated" padding="lg" style={styles.progressCard}>
                <Text style={styles.sectionTitle}>Progress</Text>

                <View style={styles.ringsContainer}>
                    <MultiRing rings={rings} size={180} gap={6} />

                    <View style={styles.ringsCenter}>
                        <Text style={styles.ringsCenterValue}>Kcal</Text>
                        <Text style={styles.ringsCenterLabel}>{Math.round(today.calories)}</Text>
                    </View>
                </View>
            </Card>

            {/* Metric Pills Row 1 */}
            <View style={styles.metricsRow}>
                <MetricPill
                    label="Calories"
                    value={`${Math.round(today.calories)} Cal`}
                    icon={<Icon name="fire" size={18} color={colors.rings.calories} />}
                    backgroundColor={colors.primary.yellow}
                    style={styles.metricPill}
                />
                <MetricPill
                    label="Steps"
                    value={`${today.steps.toLocaleString()}`}
                    icon={<Icon name="footprints" size={18} color={colors.rings.steps} />}
                    backgroundColor={colors.primary.green}
                    style={styles.metricPill}
                />
                <MetricPill
                    label="Moving"
                    value={`${today.movingMinutes} min`}
                    icon={<Icon name="running" size={18} color={colors.rings.moving} />}
                    backgroundColor={colors.primary.blue}
                    style={styles.metricPill}
                />
            </View>

            {/* Metric Pills Row 2 */}
            <View style={styles.metricsRow}>
                <MetricPill
                    label="Standing"
                    value={`${today.standingHours} hours`}
                    icon={<Icon name="standing" size={18} color={colors.rings.standing} />}
                    backgroundColor={colors.background.tertiary}
                    style={styles.metricPill}
                />
            </View>

            {/* Bottom Stats */}
            <View style={styles.bottomStats}>
                <Card variant="outlined" padding="md" style={styles.bottomStatCard}>
                    <View style={styles.statRow}>
                        <View style={styles.statIconContainer}>
                            <Icon name="moon" size={24} color={colors.primary.cyan} />
                        </View>
                        <View>
                            <Text style={styles.statLabel}>Sleep</Text>
                            <Text style={styles.statValue}>6.5 / 8hrs</Text>
                        </View>
                    </View>
                </Card>

                <Card variant="outlined" padding="md" style={styles.bottomStatCard}>
                    <View style={styles.statRow}>
                        <View style={styles.statIconContainer}>
                            <Icon name="heartFilled" size={24} color={colors.rings.calories} />
                        </View>
                        <View>
                            <Text style={styles.statLabel}>Heart rate</Text>
                            <Text style={styles.statValue}>{today.heartRate} Bpm</Text>
                        </View>
                    </View>
                </Card>
            </View>
        </Screen>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    avatarContainer: {
        marginRight: spacing.md,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.primary.cyan,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h4,
        color: colors.text.primary,
    },
    greeting: {
        flex: 1,
    },
    greetingText: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.text.muted,
    },
    userName: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h4,
        color: colors.text.primary,
    },
    headerActions: {
        flexDirection: 'row',
        gap: spacing.sm,
    },
    notificationBadge: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.background.tertiary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    notificationIcon: {
        fontSize: 18,
    },
    expandIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.background.tertiary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    expandText: {
        fontSize: 16,
    },
    progressCard: {
        marginBottom: spacing.lg,
        alignItems: 'center',
    },
    sectionTitle: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h4,
        color: colors.text.primary,
        alignSelf: 'flex-start',
        marginBottom: spacing.lg,
    },
    ringsContainer: {
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    ringsCenter: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
    },
    ringsCenterValue: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.text.muted,
    },
    ringsCenterLabel: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h3,
        color: colors.text.primary,
    },
    metricsRow: {
        flexDirection: 'row',
        marginBottom: spacing.md,
        gap: spacing.sm,
    },
    metricPill: {
        flex: 1,
    },
    bottomStats: {
        flexDirection: 'row',
        gap: spacing.md,
        marginTop: spacing.md,
    },
    bottomStatCard: {
        flex: 1,
    },
    statRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    statIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.background.tertiary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statLabel: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.text.muted,
    },
    statValue: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.body1,
        color: colors.text.primary,
    },
});
