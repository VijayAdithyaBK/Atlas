/**
 * Toggle Component
 *
 * Switch/toggle for boolean settings.
 * Matches Settings screen design.
 */

import React, { memo, useCallback, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
} from 'react-native';
import { colors } from '../../theme/colors';
import { fontFamily, fontSize } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const TOGGLE_WIDTH = 50;
const TOGGLE_HEIGHT = 28;
const THUMB_SIZE = 22;
const THUMB_MARGIN = 3;

/**
 * @param {Object} props
 * @param {boolean} props.value - Toggle state
 * @param {(value: boolean) => void} props.onValueChange - Change handler
 * @param {string} [props.label] - Label text
 * @param {string} [props.description] - Description text below label
 * @param {boolean} [props.disabled] - Disabled state
 * @param {Object} [props.style] - Additional container styles
 */
const Toggle = ({
    value,
    onValueChange,
    label,
    description,
    disabled = false,
    style,
}) => {
    const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

    useEffect(() => {
        Animated.spring(animatedValue, {
            toValue: value ? 1 : 0,
            useNativeDriver: false,
            friction: 8,
            tension: 100,
        }).start();
    }, [value, animatedValue]);

    const handleToggle = useCallback(() => {
        if (!disabled) {
            onValueChange?.(!value);
        }
    }, [disabled, onValueChange, value]);

    const thumbPosition = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [THUMB_MARGIN, TOGGLE_WIDTH - THUMB_SIZE - THUMB_MARGIN],
    });

    const backgroundColor = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [colors.border.medium, colors.primary.cyan],
    });

    return (
        <TouchableOpacity
            style={[styles.container, style]}
            onPress={handleToggle}
            disabled={disabled}
            activeOpacity={0.7}
            accessibilityRole="switch"
            accessibilityState={{ checked: value, disabled }}
        >
            <View style={styles.content}>
                {label && (
                    <View style={styles.labelContainer}>
                        <Text style={[styles.label, disabled && styles.labelDisabled]}>
                            {label}
                        </Text>
                        {description && (
                            <Text style={styles.description}>{description}</Text>
                        )}
                    </View>
                )}

                <Animated.View
                    style={[
                        styles.track,
                        { backgroundColor },
                        disabled && styles.trackDisabled,
                    ]}
                >
                    <Animated.View
                        style={[
                            styles.thumb,
                            { transform: [{ translateX: thumbPosition }] },
                        ]}
                    />
                </Animated.View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: spacing.md,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    labelContainer: {
        flex: 1,
        marginRight: spacing.lg,
    },
    label: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body1,
        color: colors.text.primary,
    },
    labelDisabled: {
        color: colors.text.muted,
    },
    description: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.secondary,
        marginTop: spacing.xs,
    },
    track: {
        width: TOGGLE_WIDTH,
        height: TOGGLE_HEIGHT,
        borderRadius: TOGGLE_HEIGHT / 2,
        justifyContent: 'center',
    },
    trackDisabled: {
        opacity: 0.5,
    },
    thumb: {
        width: THUMB_SIZE,
        height: THUMB_SIZE,
        borderRadius: THUMB_SIZE / 2,
        backgroundColor: colors.background.primary,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
        elevation: 3,
    },
});

export default memo(Toggle);
