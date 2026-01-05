/**
 * MetricCard Component
 *
 * Card displaying a single metric (water, steps, heart rate).
 * Based on My Activity screen design.
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { fontFamily, fontSize } from '../../theme/typography';
import { Card, Icon } from '../common';
import { spacing, borderRadius, shadows } from '../../theme/spacing';

/**
 * @param {Object} props
 * @param {string} props.title - Metric name (e.g., "Water", "Steps")
 * @param {string | number} props.value - Metric value
 * @param {string} [props.unit] - Unit label (e.g., "Liters", "kcal")
 * @param {React.ReactNode} [props.icon] - Icon component
 * @param {string} [props.iconColor] - Icon background color
 * @param {() => void} [props.onPress] - Press handler
 * @param {'compact' | 'normal' | 'large'} [props.size='normal'] - Card size
 * @param {Object} [props.style] - Additional styles
 */
const MetricCard = ({
    title,
    value,
    unit,
    icon,
    iconColor = colors.primary.blue,
    onPress,
    size = 'normal',
    style,
}) => {
    const Container = onPress ? TouchableOpacity : View;

    return (
        <Container
            style={[styles.container, styles[`container_${size}`], style]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                {icon && (
                    <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
                        {icon}
                    </View>
                )}
            </View>

            <View style={styles.valueContainer}>
                <Text style={[styles.value, styles[`value_${size}`]]}>{value}</Text>
                {unit && <Text style={styles.unit}>{unit}</Text>}
            </View>

            {onPress && (
                <View style={styles.arrow}>
                    <Icon name="chevronRight" size={20} color={colors.text.muted} />
                </View>
            )}
        </Container>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.background.card,
        borderRadius: borderRadius.xl,
        padding: spacing.lg,
        ...shadows.sm,
    },
    container_compact: {
        padding: spacing.md,
    },
    container_normal: {
        padding: spacing.lg,
    },
    container_large: {
        padding: spacing.xl,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    title: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body2,
        color: colors.text.secondary,
    },
    iconContainer: {
        width: 28,
        height: 28,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    valueContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    value: {
        fontFamily: fontFamily.bold,
        color: colors.text.primary,
    },
    value_compact: {
        fontSize: fontSize.h4,
    },
    value_normal: {
        fontSize: fontSize.h3,
    },
    value_large: {
        fontSize: fontSize.h1,
    },
    unit: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
        marginLeft: spacing.xs,
    },
    arrow: {
        position: 'absolute',
        right: spacing.lg,
        bottom: spacing.lg,
    },
    arrowText: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.h3,
        color: colors.text.muted,
    },
});

export default memo(MetricCard);
