/**
 * Button Component
 *
 * Primary interactive component following Atlas design system.
 * Supports multiple variants: primary, secondary, outline, ghost.
 */

import React, { memo, useCallback } from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    View,
} from 'react-native';
import { colors } from '../../theme/colors';
import { textStyles, fontFamily } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';

/**
 * @param {Object} props
 * @param {string} props.title - Button text
 * @param {() => void} props.onPress - Press handler
 * @param {'primary' | 'secondary' | 'outline' | 'ghost'} [props.variant='primary'] - Button style variant
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - Button size
 * @param {boolean} [props.disabled] - Disabled state
 * @param {boolean} [props.loading] - Loading state
 * @param {React.ReactNode} [props.leftIcon] - Icon before text
 * @param {React.ReactNode} [props.rightIcon] - Icon after text
 * @param {boolean} [props.fullWidth] - Take full container width
 * @param {Object} [props.style] - Additional container styles
 */
const Button = ({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    style,
}) => {
    const handlePress = useCallback(() => {
        if (!disabled && !loading) {
            onPress?.();
        }
    }, [disabled, loading, onPress]);

    const buttonStyles = [
        styles.base,
        styles[variant],
        styles[`size_${size}`],
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
    ];

    const textStyles = [
        styles.text,
        styles[`text_${variant}`],
        styles[`text_${size}`],
        disabled && styles.textDisabled,
    ];

    const loaderColor =
        variant === 'primary' || variant === 'secondary'
            ? colors.text.primary
            : colors.text.primary;

    return (
        <TouchableOpacity
            style={buttonStyles}
            onPress={handlePress}
            disabled={disabled || loading}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityState={{ disabled: disabled || loading }}
        >
            {loading ? (
                <ActivityIndicator size="small" color={loaderColor} />
            ) : (
                <View style={styles.content}>
                    {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
                    <Text style={textStyles}>{title}</Text>
                    {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    base: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: borderRadius.lg,
        ...shadows.sm,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    // Variants
    primary: {
        backgroundColor: colors.primary.cyan,
    },
    secondary: {
        backgroundColor: colors.primary.green,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: colors.text.primary,
    },
    ghost: {
        backgroundColor: 'transparent',
        ...shadows.none,
    },

    // Sizes
    size_sm: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.lg,
        minHeight: 36,
    },
    size_md: {
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xl,
        minHeight: 44,
    },
    size_lg: {
        paddingVertical: spacing.lg,
        paddingHorizontal: spacing.xxl,
        minHeight: 52,
    },

    // States
    disabled: {
        opacity: 0.5,
    },
    fullWidth: {
        width: '100%',
    },

    // Text
    text: {
        fontFamily: fontFamily.semibold,
        textAlign: 'center',
    },
    text_primary: {
        color: colors.text.primary,
    },
    text_secondary: {
        color: colors.text.primary,
    },
    text_outline: {
        color: colors.text.primary,
    },
    text_ghost: {
        color: colors.text.primary,
    },
    text_sm: {
        fontSize: 14,
    },
    text_md: {
        fontSize: 16,
    },
    text_lg: {
        fontSize: 18,
    },
    textDisabled: {
        color: colors.text.muted,
    },

    // Icons
    iconLeft: {
        marginRight: spacing.sm,
    },
    iconRight: {
        marginLeft: spacing.sm,
    },
});

export default memo(Button);
