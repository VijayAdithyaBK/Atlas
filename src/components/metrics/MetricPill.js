/**
 * MetricPill Component
 *
 * Small pill-shaped metric display with icon.
 * Used in Home dashboard for quick stats.
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { fontFamily, fontSize } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';

/**
 * @param {Object} props
 * @param {string} props.label - Metric label
 * @param {string | number} props.value - Metric value
 * @param {React.ReactNode} [props.icon] - Icon component
 * @param {string} [props.backgroundColor] - Pill background color
 * @param {() => void} [props.onPress] - Press handler
 * @param {Object} [props.style] - Additional styles
 */
const MetricPill = ({
    label,
    value,
    icon,
    backgroundColor = colors.primary.green,
    onPress,
    style,
}) => {
    const Container = onPress ? TouchableOpacity : View;

    return (
        <Container
            style={[styles.container, { backgroundColor }, style]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <View style={styles.textContainer}>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.value}>{value}</Text>
            </View>
        </Container>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: borderRadius.lg,
        ...shadows.sm,
    },
    iconContainer: {
        marginRight: spacing.sm,
    },
    textContainer: {
        flex: 1,
    },
    label: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.text.secondary,
    },
    value: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.body2,
        color: colors.text.primary,
    },
});

export default memo(MetricPill);
