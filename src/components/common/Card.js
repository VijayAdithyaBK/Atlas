/**
 * Card Component
 *
 * Container component for content grouping.
 * Used for metric cards, activity sections, etc.
 */

import React, { memo } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing, borderRadius, shadows } from '../../theme/spacing';

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {'default' | 'elevated' | 'outlined' | 'colored'} [props.variant='default'] - Card style
 * @param {string} [props.backgroundColor] - Custom background color (for colored variant)
 * @param {() => void} [props.onPress] - Makes card pressable
 * @param {'sm' | 'md' | 'lg'} [props.padding='md'] - Internal padding size
 * @param {Object} [props.style] - Additional styles
 */
const Card = ({
    children,
    variant = 'default',
    backgroundColor,
    onPress,
    padding = 'md',
    style,
}) => {
    const cardStyles = [
        styles.base,
        styles[variant],
        styles[`padding_${padding}`],
        backgroundColor && { backgroundColor },
        style,
    ];

    if (onPress) {
        return (
            <TouchableOpacity
                style={cardStyles}
                onPress={onPress}
                activeOpacity={0.7}
                accessibilityRole="button"
            >
                {children}
            </TouchableOpacity>
        );
    }

    return <View style={cardStyles}>{children}</View>;
};

const styles = StyleSheet.create({
    base: {
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
    },

    // Variants
    default: {
        backgroundColor: colors.background.card,
    },
    elevated: {
        backgroundColor: colors.background.card,
        ...shadows.md,
    },
    outlined: {
        backgroundColor: colors.background.card,
        borderWidth: 1,
        borderColor: colors.border.light,
    },
    colored: {
        backgroundColor: colors.primary.green,
    },

    // Padding
    padding_sm: {
        padding: spacing.md,
    },
    padding_md: {
        padding: spacing.lg,
    },
    padding_lg: {
        padding: spacing.xl,
    },
});

export default memo(Card);
