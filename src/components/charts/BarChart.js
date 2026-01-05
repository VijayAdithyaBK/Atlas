/**
 * BarChart Component
 *
 * Simple bar chart for statistics display.
 * Used in My Activity screen.
 */

import React, { memo, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors } from '../../theme/colors';
import { fontFamily, fontSize } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

/**
 * @param {Object} props
 * @param {Array<{value: number, label: string}>} props.data - Chart data
 * @param {number} [props.height=120] - Chart height
 * @param {string} [props.barColor] - Bar fill color
 * @param {boolean} [props.showLabels=true] - Show x-axis labels
 * @param {boolean} [props.showValues=false] - Show values above bars
 * @param {boolean} [props.animated=true] - Animate on mount
 * @param {Object} [props.style] - Additional styles
 */
const BarChart = ({
    data = [],
    height = 120,
    barColor = colors.chart.primary,
    showLabels = true,
    showValues = false,
    animated = true,
    style,
}) => {
    const maxValue = Math.max(...data.map(d => d.value), 1);

    return (
        <View style={[styles.container, { height: height + (showLabels ? 24 : 0) }, style]}>
            <View style={[styles.chartArea, { height }]}>
                {data.map((item, index) => {
                    const barHeight = (item.value / maxValue) * height;

                    return (
                        <AnimatedBar
                            key={index}
                            height={barHeight}
                            maxHeight={height}
                            color={barColor}
                            value={item.value}
                            showValue={showValues}
                            animated={animated}
                            delay={index * 50}
                        />
                    );
                })}
            </View>

            {showLabels && (
                <View style={styles.labelsContainer}>
                    {data.map((item, index) => (
                        <View key={index} style={styles.labelWrapper}>
                            <Text style={styles.label} numberOfLines={1}>
                                {item.label}
                            </Text>
                        </View>
                    ))}
                </View>
            )}
        </View>
    );
};

const AnimatedBar = memo(({
    height,
    maxHeight,
    color,
    value,
    showValue,
    animated,
    delay,
}) => {
    const animatedHeight = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (animated) {
            Animated.timing(animatedHeight, {
                toValue: height,
                duration: 600,
                delay,
                useNativeDriver: false,
            }).start();
        } else {
            animatedHeight.setValue(height);
        }
    }, [height, animated, delay, animatedHeight]);

    return (
        <View style={styles.barWrapper}>
            {showValue && (
                <Text style={styles.barValue}>{value}</Text>
            )}
            <Animated.View
                style={[
                    styles.bar,
                    {
                        height: animatedHeight,
                        backgroundColor: color,
                    },
                ]}
            />
        </View>
    );
});

/**
 * SleepBar Component
 *
 * Horizontal segmented bar for sleep quality visualization.
 * Based on Challenge screen design.
 */
export const SleepBar = memo(({
    segments = [],
    height = 24,
    startLabel = '10pm',
    endLabel = '6:30AM',
    style,
}) => {
    const totalDuration = segments.reduce((sum, s) => sum + s.duration, 0);

    return (
        <View style={[styles.sleepContainer, style]}>
            <View style={styles.sleepLabels}>
                <Text style={styles.sleepLabel}>{startLabel}</Text>
                <Text style={styles.sleepLabel}>{endLabel}</Text>
            </View>
            <View style={[styles.sleepBar, { height }]}>
                {segments.map((segment, index) => {
                    const width = `${(segment.duration / totalDuration) * 100}%`;
                    const isDeep = segment.type === 'deep';
                    const isAwake = segment.type === 'awake';

                    return (
                        <View
                            key={index}
                            style={[
                                styles.sleepSegment,
                                {
                                    width,
                                    backgroundColor: isAwake
                                        ? 'transparent'
                                        : isDeep
                                            ? colors.primary.cyan
                                            : `${colors.primary.cyan}60`,
                                },
                            ]}
                        />
                    );
                })}
            </View>
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    chartArea: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.xs,
    },
    barWrapper: {
        flex: 1,
        alignItems: 'center',
        marginHorizontal: 2,
    },
    bar: {
        width: '80%',
        minWidth: 12,
        borderRadius: 4,
    },
    barValue: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.small,
        color: colors.text.secondary,
        marginBottom: 4,
    },
    labelsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.sm,
    },
    labelWrapper: {
        flex: 1,
        alignItems: 'center',
    },
    label: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.small,
        color: colors.text.muted,
    },

    // Sleep bar styles
    sleepContainer: {
        width: '100%',
    },
    sleepLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.xs,
    },
    sleepLabel: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.text.muted,
    },
    sleepBar: {
        flexDirection: 'row',
        borderRadius: 4,
        overflow: 'hidden',
        backgroundColor: colors.background.tertiary,
    },
    sleepSegment: {
        height: '100%',
    },
});

export default memo(BarChart);
