/**
 * Input Component
 *
 * Text input with label and error support.
 * Used in forms (login, settings, etc.)
 */

import React, { memo, useState, useCallback } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { colors } from '../../theme/colors';
import { fontFamily, fontSize } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

/**
 * @param {Object} props
 * @param {string} [props.label] - Input label
 * @param {string} [props.placeholder] - Placeholder text
 * @param {string} props.value - Input value
 * @param {(text: string) => void} props.onChangeText - Change handler
 * @param {'default' | 'email' | 'password' | 'number'} [props.type='default'] - Input type
 * @param {string} [props.error] - Error message
 * @param {boolean} [props.disabled] - Disabled state
 * @param {React.ReactNode} [props.leftIcon] - Icon on the left
 * @param {React.ReactNode} [props.rightIcon] - Icon on the right
 * @param {() => void} [props.onRightIconPress] - Right icon press handler
 * @param {Object} [props.style] - Additional container styles
 */
const Input = ({
    label,
    placeholder,
    value,
    onChangeText,
    type = 'default',
    error,
    disabled = false,
    leftIcon,
    rightIcon,
    onRightIconPress,
    style,
    ...rest
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleFocus = useCallback(() => setIsFocused(true), []);
    const handleBlur = useCallback(() => setIsFocused(false), []);
    const togglePassword = useCallback(() => setShowPassword(prev => !prev), []);

    const isPassword = type === 'password';
    const keyboardType = type === 'email' ? 'email-address' : type === 'number' ? 'numeric' : 'default';

    const containerStyles = [
        styles.inputContainer,
        isFocused && styles.inputFocused,
        error && styles.inputError,
        disabled && styles.inputDisabled,
    ];

    return (
        <View style={[styles.container, style]}>
            {label && <Text style={styles.label}>{label}</Text>}

            <View style={containerStyles}>
                {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}

                <TextInput
                    style={[styles.input, leftIcon && styles.inputWithLeftIcon]}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={colors.text.muted}
                    keyboardType={keyboardType}
                    secureTextEntry={isPassword && !showPassword}
                    editable={!disabled}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    autoCapitalize={type === 'email' ? 'none' : 'sentences'}
                    autoCorrect={type !== 'email' && type !== 'password'}
                    {...rest}
                />

                {isPassword && (
                    <TouchableOpacity onPress={togglePassword} style={styles.iconRight}>
                        <Text style={styles.toggleText}>
                            {showPassword ? 'Hide' : 'Show'}
                        </Text>
                    </TouchableOpacity>
                )}

                {rightIcon && !isPassword && (
                    <TouchableOpacity
                        onPress={onRightIconPress}
                        style={styles.iconRight}
                        disabled={!onRightIconPress}
                    >
                        {rightIcon}
                    </TouchableOpacity>
                )}
            </View>

            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.lg,
    },
    label: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body3,
        color: colors.text.secondary,
        marginBottom: spacing.sm,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background.tertiary,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: 'transparent',
        paddingHorizontal: spacing.lg,
        minHeight: 52,
    },
    inputFocused: {
        borderColor: colors.primary.cyan,
        backgroundColor: colors.background.primary,
    },
    inputError: {
        borderColor: colors.status.error,
    },
    inputDisabled: {
        opacity: 0.6,
    },
    input: {
        flex: 1,
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body1,
        color: colors.text.primary,
        paddingVertical: spacing.md,
    },
    inputWithLeftIcon: {
        marginLeft: spacing.sm,
    },
    iconLeft: {
        marginRight: spacing.sm,
    },
    iconRight: {
        marginLeft: spacing.sm,
        padding: spacing.xs,
    },
    toggleText: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body3,
        color: colors.text.secondary,
    },
    errorText: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.status.error,
        marginTop: spacing.xs,
    },
});

export default memo(Input);
