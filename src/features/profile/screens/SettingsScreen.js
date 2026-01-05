/**
 * Settings Screen
 *
 * App settings with toggles for sync, notifications, etc.
 * Based on Settings UI design.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Screen } from '../../../components/layout';
import { Card, Toggle } from '../../../components/common';
import { colors } from '../../../theme/colors';
import { fontFamily, fontSize } from '../../../theme/typography';
import { spacing, borderRadius } from '../../../theme/spacing';
import { useSettings } from '../../../store/context';

export default function SettingsScreen({ navigation }) {
    const {
        country,
        deviceMAC,
        syncEnabled,
        notifications,
        connectionAlerts,
        phoneCalls,
        toggleSetting,
        updateSetting,
    } = useSettings();

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <Screen scroll={true} padded={true}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Setting</Text>
                <View style={styles.headerIcon}>
                    <Text>⏰</Text>
                </View>
            </View>

            {/* Country Selector */}
            <Card variant="outlined" padding="lg" style={styles.card}>
                <Text style={styles.label}>Select Country</Text>
                <TouchableOpacity style={styles.selector}>
                    <Text style={styles.selectorText}>{country}</Text>
                    <Text style={styles.selectorIcon}>▼</Text>
                </TouchableOpacity>
            </Card>

            {/* Device MAC Address */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Device MAC address</Text>
                <Text style={styles.macAddress}>{deviceMAC}</Text>
            </View>

            {/* Settings Toggles */}
            <Card variant="outlined" padding="md" style={styles.toggleCard}>
                <TouchableOpacity style={styles.settingRow}>
                    <Text style={styles.settingLabel}>Sync with the cloud</Text>
                    <Text style={styles.settingArrow}>›</Text>
                </TouchableOpacity>

                <View style={styles.divider} />

                <Toggle
                    label="Notifications"
                    value={notifications}
                    onValueChange={() => toggleSetting('notifications')}
                />

                <View style={styles.divider} />

                <Toggle
                    label="Connection alerts"
                    value={connectionAlerts}
                    onValueChange={() => toggleSetting('connectionAlerts')}
                />

                <View style={styles.divider} />

                <Toggle
                    label="Phone calls"
                    value={phoneCalls}
                    onValueChange={() => toggleSetting('phoneCalls')}
                />
            </Card>

            {/* Continue Button */}
            <TouchableOpacity style={styles.continueButton}>
                <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>
        </Screen>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 24,
        color: colors.text.primary,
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
    card: {
        marginBottom: spacing.lg,
    },
    label: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
        marginBottom: spacing.sm,
    },
    selector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.background.tertiary,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        borderRadius: borderRadius.md,
    },
    selectorText: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body1,
        color: colors.text.primary,
    },
    selectorIcon: {
        fontSize: 12,
        color: colors.text.muted,
    },
    section: {
        marginBottom: spacing.lg,
        alignItems: 'center',
    },
    sectionTitle: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
        marginBottom: spacing.xs,
    },
    macAddress: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body1,
        color: colors.text.secondary,
    },
    toggleCard: {
        marginBottom: spacing.xl,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: spacing.md,
    },
    settingLabel: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body1,
        color: colors.text.primary,
    },
    settingArrow: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.h4,
        color: colors.text.muted,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border.light,
    },
    continueButton: {
        backgroundColor: colors.primary.cyan,
        paddingVertical: spacing.lg,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
    },
    continueText: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.body1,
        color: colors.text.primary,
    },
});
