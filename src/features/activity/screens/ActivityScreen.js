/**
 * Activity Screen (My Activity)
 *
 * Shows weekly calendar, activity cards, and statistics.
 * Based on "My Activity" UI design.
 */

import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Screen, Header } from '../../../components/layout';
import { Card, Icon } from '../../../components/common';
import { MetricCard, WeeklyCalendar } from '../../../components/metrics';
import { BarChart } from '../../../components/charts';
import { colors } from '../../../theme/colors';
import { fontFamily, fontSize } from '../../../theme/typography';
import { spacing } from '../../../theme/spacing';
import { useActivity } from '../../../store/context';

export default function ActivityScreen() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const { today, weeklyData, heartRateHistory } = useActivity();

    // Transform weekly data for bar chart
    const chartData = useMemo(() =>
        weeklyData.map(d => ({ label: d.day, value: d.calories })),
        [weeklyData]
    );

    return (
        <Screen scroll={true} padded={false}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>My Activity</Text>
                <View style={styles.headerIcon}>
                    <Icon name="clock" size={20} color={colors.text.primary} />
                </View>
            </View>

            {/* Weekly Calendar */}
            <WeeklyCalendar
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
                style={styles.calendar}
            />

            {/* Activity Cards Grid */}
            <View style={styles.cardsContainer}>
                <View style={styles.cardsRow}>
                    {/* Water Card */}
                    <MetricCard
                        title="Water"
                        value={today.water.toFixed(1)}
                        unit="Liters"
                        icon={<Icon name="water" size={20} color={colors.primary.blue} />}
                        iconColor={colors.primary.blue}
                        onPress={() => logWater(0.25)}
                        style={styles.metricCard}
                    />

                    <Card variant="elevated" padding="md" style={styles.heartCard}>
                        <View style={styles.heartHeader}>
                            <Text style={styles.cardTitle}>Hearts</Text>
                            <Icon name="heartFilled" size={20} color={colors.rings.calories} />
                        </View>
                        <View style={styles.heartChart}>
                            {heartRateHistory.slice(-6).map((point, index) => (
                                <View
                                    key={index}
                                    style={[
                                        styles.heartBar,
                                        {
                                            height: (point.value / 120) * 40,
                                            backgroundColor: `${colors.primary.green}${60 + index * 15}`,
                                        },
                                    ]}
                                />
                            ))}
                        </View>
                    </Card>
                </View>

                <View style={styles.cardsRow}>
                    <MetricCard
                        title="Steps"
                        value={today.calories.toFixed(2)}
                        unit="kcal"
                        icon={<Icon name="walking" size={18} color={colors.primary.yellow} />}
                        iconColor={colors.primary.yellow}
                        onPress={() => console.log('Steps clicked')}
                        style={styles.metricCard}
                    />

                    {/* BPM Card */}
                    <Card
                        variant="colored"
                        backgroundColor={colors.primary.green}
                        padding="md"
                        style={styles.bpmCard}
                    >
                        <Text style={styles.bpmValue}>{today.heartRate}</Text>
                        <Text style={styles.bpmLabel}>Bpm</Text>
                    </Card>
                </View>
            </View>

            {/* Statistics Section */}
            <View style={styles.statsSection}>
                <View style={styles.statsHeader}>
                    <Text style={styles.statsTitle}>Statistic</Text>
                    <View style={styles.statsLabel}>
                        <Text style={styles.statsLabelText}>190 Kcal</Text>
                    </View>
                </View>

                <Card variant="default" padding="lg" style={styles.chartCard}>
                    <BarChart
                        data={chartData}
                        height={100}
                        barColor={colors.chart.primary}
                        showLabels={true}
                        animated={true}
                    />
                </Card>

                <Text style={styles.testimonial}>
                    My progress remains clear and consistent, keeping me motivated.
                </Text>
            </View>
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.screenHorizontal,
        paddingVertical: spacing.lg,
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
    calendar: {
        marginBottom: spacing.lg,
    },
    cardsContainer: {
        paddingHorizontal: spacing.screenHorizontal,
        gap: spacing.md,
    },
    cardsRow: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    metricCard: {
        flex: 1,
    },
    heartCard: {
        flex: 1,
    },
    heartHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    cardTitle: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body2,
        color: colors.text.secondary,
    },
    heartIcon: {
        fontSize: 20,
    },
    heartChart: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 50,
        paddingTop: spacing.sm,
    },
    heartBar: {
        width: 16,
        borderRadius: 4,
    },
    stepsIcon: {
        fontSize: 16,
    },
    bpmCard: {
        flex: 0.6,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bpmValue: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h1,
        color: colors.text.primary,
    },
    bpmLabel: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.secondary,
    },
    statsSection: {
        paddingHorizontal: spacing.screenHorizontal,
        marginTop: spacing.xl,
    },
    statsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    statsTitle: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h4,
        color: colors.text.primary,
    },
    statsLabel: {
        backgroundColor: colors.primary.green,
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.md,
        borderRadius: 12,
    },
    statsLabelText: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.caption,
        color: colors.text.primary,
    },
    chartCard: {
        marginBottom: spacing.md,
    },
    testimonial: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
        fontStyle: 'italic',
        textAlign: 'center',
        marginTop: spacing.md,
    },
});
