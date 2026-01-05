/**
 * Workout Screen
 *
 * Shows immersive training card, progress ring, and muscle workload.
 * Based on the Workout UI design.
 */

import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Screen } from '../../../components/layout';
import { Card, Icon } from '../../../components/common';
import { ProgressRing } from '../../../components/charts';
import { colors } from '../../../theme/colors';
import { fontFamily, fontSize } from '../../../theme/typography';
import { spacing, borderRadius } from '../../../theme/spacing';

export default function WorkoutScreen() {
    return (
        <Screen scroll={true} padded={true}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Workout</Text>
                <View style={styles.headerIcon}>
                    <Icon name="clock" size={20} color={colors.text.primary} />
                </View>
            </View>

            {/* Immersive Training Card */}
            <Card
                variant="colored"
                backgroundColor={colors.primary.cyan}
                padding="lg"
                style={styles.trainingCard}
            >
                <View style={styles.trainingLabel}>
                    <Text style={styles.trainingLabelText}>AIDING</Text>
                </View>
                <Text style={styles.trainingTitle}>Immersive sensory training</Text>
                <Text style={styles.trainingSubtitle}>Let your senses move you</Text>
            </Card>

            {/* Workout Progress */}
            <Card variant="elevated" padding="lg" style={styles.progressCard}>
                <View style={styles.progressHeader}>
                    <Text style={styles.progressTitle}>Workout Progress</Text>
                    <Text style={styles.progressSubtitle}>12 exercise left</Text>
                </View>
                <View style={styles.progressRingContainer}>
                    <ProgressRing
                        progress={76}
                        size={80}
                        strokeWidth={8}
                        color={colors.primary.cyan}
                        showValue={true}
                    />
                </View>
            </Card>

            {/* Muscles Workload */}
            <View style={styles.musclesSection}>
                <Text style={styles.sectionTitle}>Muscles workload</Text>
                <Text style={styles.sectionSubtitle}>
                    Select muscles to your own, start exercising
                </Text>

                {/* Body Diagram */}
                <View style={styles.bodyDiagram}>
                    {/* Simplified body representation */}
                    <View style={styles.bodyFront}>
                        <View style={styles.bodyHead} />
                        <View style={styles.bodyTorso}>
                            <View style={[styles.shoulder, styles.shoulderLeft, styles.muscleActive]} />
                            <View style={[styles.shoulder, styles.shoulderRight, styles.muscleActive]} />
                        </View>
                        <View style={styles.bodyLegs}>
                            <View style={[styles.quad, styles.quadLeft, styles.muscleActive]} />
                            <View style={[styles.quad, styles.quadRight, styles.muscleActive]} />
                        </View>
                    </View>

                    <View style={styles.bodyBack}>
                        <View style={styles.bodyHead} />
                        <View style={styles.bodyTorso} />
                        <View style={styles.bodyLegs} />
                    </View>
                </View>

                {/* Muscle Labels */}
                <View style={styles.muscleLabels}>
                    <View style={styles.muscleLabelItem}>
                        <View style={[styles.muscleDot, { backgroundColor: colors.primary.cyan }]} />
                        <Text style={styles.muscleLabelText}>Shoulders</Text>
                    </View>
                    <View style={styles.muscleLabelItem}>
                        <View style={[styles.muscleDot, { backgroundColor: colors.primary.cyan }]} />
                        <Text style={styles.muscleLabelText}>Quads</Text>
                    </View>
                </View>
            </View>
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
    trainingCard: {
        marginBottom: spacing.lg,
    },
    trainingLabel: {
        backgroundColor: colors.text.primary,
        alignSelf: 'flex-start',
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.sm,
        borderRadius: 4,
        marginBottom: spacing.md,
    },
    trainingLabelText: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.caption,
        color: colors.text.inverse,
    },
    trainingTitle: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h3,
        color: colors.text.primary,
        marginBottom: spacing.xs,
    },
    trainingSubtitle: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body2,
        color: colors.text.secondary,
    },
    progressCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    progressHeader: {
        flex: 1,
    },
    progressTitle: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h5,
        color: colors.text.primary,
        marginBottom: spacing.xs,
    },
    progressSubtitle: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
    },
    progressRingContainer: {
        marginLeft: spacing.lg,
    },
    musclesSection: {
        marginTop: spacing.md,
    },
    sectionTitle: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h4,
        color: colors.text.primary,
        marginBottom: spacing.xs,
    },
    sectionSubtitle: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
        marginBottom: spacing.lg,
    },
    bodyDiagram: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: spacing.xl,
        marginBottom: spacing.lg,
        paddingVertical: spacing.lg,
    },
    bodyFront: {
        alignItems: 'center',
    },
    bodyBack: {
        alignItems: 'center',
        opacity: 0.5,
    },
    bodyHead: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: colors.border.light,
        marginBottom: spacing.xs,
    },
    bodyTorso: {
        width: 50,
        height: 60,
        backgroundColor: colors.border.light,
        borderRadius: 8,
        marginBottom: spacing.xs,
        position: 'relative',
    },
    shoulder: {
        position: 'absolute',
        width: 14,
        height: 20,
        borderRadius: 6,
        top: 0,
    },
    shoulderLeft: {
        left: -10,
    },
    shoulderRight: {
        right: -10,
    },
    bodyLegs: {
        flexDirection: 'row',
        gap: 4,
    },
    quad: {
        width: 18,
        height: 50,
        backgroundColor: colors.border.light,
        borderRadius: 6,
    },
    quadLeft: {},
    quadRight: {},
    muscleActive: {
        backgroundColor: colors.primary.cyan,
    },
    muscleLabels: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: spacing.xl,
    },
    muscleLabelItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    muscleDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    muscleLabelText: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.secondary,
    },
});
