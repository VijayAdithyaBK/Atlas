/**
 * Screen Layout Component
 *
 * Wrapper for screen content with safe area handling.
 */

import React, { memo } from 'react';
import { View, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children - Screen content
 * @param {'light' | 'dark'} [props.statusBarStyle='dark'] - Status bar style
 * @param {boolean} [props.scroll=true] - Enable scrolling
 * @param {string} [props.backgroundColor] - Background color
 * @param {boolean} [props.padded=true] - Apply horizontal padding
 * @param {Object} [props.style] - Additional styles
 */
const Screen = ({
    children,
    statusBarStyle = 'dark',
    scroll = true,
    backgroundColor = colors.background.primary,
    padded = true,
    style,
}) => {
    const contentStyle = [
        styles.content,
        padded && styles.padded,
        style,
    ];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor }]}>
            <StatusBar
                barStyle={statusBarStyle === 'dark' ? 'dark-content' : 'light-content'}
                backgroundColor={backgroundColor}
            />
            {scroll ? (
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={contentStyle}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {children}
                </ScrollView>
            ) : (
                <View style={contentStyle}>{children}</View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        paddingVertical: spacing.lg,
    },
    padded: {
        paddingHorizontal: spacing.screenHorizontal,
    },
});

export default memo(Screen);
