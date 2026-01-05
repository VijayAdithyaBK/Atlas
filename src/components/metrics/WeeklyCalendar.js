/**
 * WeeklyCalendar Component
 *
 * Horizontal week day selector.
 * Based on My Activity screen design.
 */

import React, { memo, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { fontFamily, fontSize } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/**
 * @param {Object} props
 * @param {Date} [props.selectedDate] - Currently selected date
 * @param {(date: Date) => void} [props.onDateSelect] - Date selection handler
 * @param {Date[]} [props.highlightedDates] - Dates to highlight
 * @param {Object} [props.style] - Additional styles
 */
const WeeklyCalendar = ({
    selectedDate = new Date(),
    onDateSelect,
    highlightedDates = [],
    style,
}) => {
    // Get dates for current week
    const getWeekDates = useCallback(() => {
        const current = new Date(selectedDate);
        const day = current.getDay();
        const diff = current.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday

        return Array.from({ length: 7 }, (_, i) => {
            const date = new Date(current);
            date.setDate(diff + i);
            return date;
        });
    }, [selectedDate]);

    const weekDates = getWeekDates();
    const today = new Date();

    const isDateSelected = useCallback(
        (date) => {
            return (
                date.getDate() === selectedDate.getDate() &&
                date.getMonth() === selectedDate.getMonth() &&
                date.getFullYear() === selectedDate.getFullYear()
            );
        },
        [selectedDate]
    );

    const isToday = useCallback((date) => {
        return (
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()
        );
    }, [today]);

    const handleDatePress = useCallback(
        (date) => {
            onDateSelect?.(date);
        },
        [onDateSelect]
    );

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={[styles.container, style]}
            contentContainerStyle={styles.contentContainer}
        >
            {weekDates.map((date, index) => {
                const selected = isDateSelected(date);
                const todayDate = isToday(date);

                return (
                    <TouchableOpacity
                        key={index}
                        style={[
                            styles.dayContainer,
                            selected && styles.daySelected,
                            todayDate && !selected && styles.dayToday,
                        ]}
                        onPress={() => handleDatePress(date)}
                        activeOpacity={0.7}
                    >
                        <Text
                            style={[
                                styles.dayNumber,
                                selected && styles.dayNumberSelected,
                            ]}
                        >
                            {date.getDate()}
                        </Text>
                        <Text
                            style={[
                                styles.dayName,
                                selected && styles.dayNameSelected,
                            ]}
                        >
                            {DAYS[index]}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 0,
    },
    contentContainer: {
        paddingHorizontal: spacing.md,
        gap: spacing.sm,
    },
    dayContainer: {
        alignItems: 'center',
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        borderRadius: borderRadius.lg,
        backgroundColor: colors.background.tertiary,
    },
    daySelected: {
        backgroundColor: colors.text.primary,
    },
    dayToday: {
        borderWidth: 1,
        borderColor: colors.primary.cyan,
    },
    dayNumber: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.body1,
        color: colors.text.primary,
        marginBottom: 2,
    },
    dayNumberSelected: {
        color: colors.text.inverse,
    },
    dayName: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.text.muted,
    },
    dayNameSelected: {
        color: colors.text.inverse,
    },
});

export default memo(WeeklyCalendar);
