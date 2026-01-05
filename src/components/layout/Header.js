/**
 * Header Component
 *
 * Screen header with title and optional actions.
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { fontFamily, fontSize } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

/**
 * @param {Object} props
 * @param {string} props.title - Header title
 * @param {string} [props.subtitle] - Subtitle or greeting
 * @param {React.ReactNode} [props.leftAction] - Left action component
 * @param {React.ReactNode} [props.rightAction] - Right action component
 * @param {() => void} [props.onLeftPress] - Left action handler
 * @param {() => void} [props.onRightPress] - Right action handler
 * @param {Object} [props.style] - Additional styles
 */
const Header = ({
    title,
    subtitle,
    leftAction,
    rightAction,
    onLeftPress,
    onRightPress,
    style,
}) => {
    return (
        <View style={[styles.container, style]}>
            <View style={styles.leftContainer}>
                {leftAction && (
                    <TouchableOpacity
                        onPress={onLeftPress}
                        style={styles.actionButton}
                        disabled={!onLeftPress}
                    >
                        {leftAction}
                    </TouchableOpacity>
                )}
            </View>

            <View style={styles.titleContainer}>
                {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                <Text style={styles.title} numberOfLines={1}>
                    {title}
                </Text>
            </View>

            <View style={styles.rightContainer}>
                {rightAction && (
                    <TouchableOpacity
                        onPress={onRightPress}
                        style={styles.actionButton}
                        disabled={!onRightPress}
                    >
                        {rightAction}
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.screenHorizontal,
        paddingVertical: spacing.md,
        minHeight: 56,
    },
    leftContainer: {
        flex: 1,
        alignItems: 'flex-start',
    },
    titleContainer: {
        flex: 2,
        alignItems: 'center',
    },
    rightContainer: {
        flex: 1,
        alignItems: 'flex-end',
    },
    title: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h4,
        color: colors.text.primary,
        textAlign: 'center',
    },
    subtitle: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.text.muted,
        marginBottom: 2,
    },
    actionButton: {
        padding: spacing.sm,
    },
});

export default memo(Header);
