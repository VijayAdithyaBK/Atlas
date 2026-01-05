/**
 * ProgressRing Component
 *
 * Circular progress indicator using SVG.
 * Supports single ring or nested multi-ring mode.
 */

import React, { memo, useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Text } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { colors } from '../../theme/colors';
import { fontFamily, fontSize } from '../../theme/typography';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/**
 * @param {Object} props
 * @param {number} props.progress - Progress value (0-100)
 * @param {number} [props.size=120] - Ring diameter
 * @param {number} [props.strokeWidth=12] - Ring thickness
 * @param {string} [props.color] - Progress color
 * @param {string} [props.backgroundColor] - Track color
 * @param {boolean} [props.showValue] - Show percentage in center
 * @param {string} [props.label] - Label text below value
 * @param {boolean} [props.animated=true] - Animate on mount
 * @param {Object} [props.style] - Additional styles
 */
const ProgressRing = ({
    progress,
    size = 120,
    strokeWidth = 12,
    color = colors.rings.calories,
    backgroundColor = colors.border.light,
    showValue = false,
    label,
    animated = true,
    style,
}) => {
    const animatedProgress = useRef(new Animated.Value(0)).current;

    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const center = size / 2;

    useEffect(() => {
        if (animated) {
            Animated.timing(animatedProgress, {
                toValue: progress,
                duration: 1000,
                useNativeDriver: true,
            }).start();
        } else {
            animatedProgress.setValue(progress);
        }
    }, [progress, animated, animatedProgress]);

    const strokeDashoffset = animatedProgress.interpolate({
        inputRange: [0, 100],
        outputRange: [circumference, 0],
    });

    return (
        <View style={[styles.container, { width: size, height: size }, style]}>
            <Svg width={size} height={size}>
                <G rotation="-90" origin={`${center}, ${center}`}>
                    {/* Background circle */}
                    <Circle
                        cx={center}
                        cy={center}
                        r={radius}
                        stroke={backgroundColor}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />
                    {/* Progress circle */}
                    <AnimatedCircle
                        cx={center}
                        cy={center}
                        r={radius}
                        stroke={color}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                    />
                </G>
            </Svg>

            {showValue && (
                <View style={styles.valueContainer}>
                    <Text style={styles.value}>{Math.round(progress)}%</Text>
                    {label && <Text style={styles.label}>{label}</Text>}
                </View>
            )}
        </View>
    );
};

/**
 * MultiRing Component
 *
 * Nested concentric progress rings for dashboard.
 * Shows Calories, Steps, Moving, Standing.
 */
export const MultiRing = memo(({
    rings = [],
    size = 200,
    gap = 8,
    style,
}) => {
    const ringCount = rings.length;
    const baseStrokeWidth = 14;

    return (
        <View style={[styles.multiRingContainer, { width: size, height: size }, style]}>
            {rings.map((ring, index) => {
                const ringSize = size - (index * (baseStrokeWidth + gap) * 2);
                const offset = index * (baseStrokeWidth + gap);

                return (
                    <View
                        key={ring.id || index}
                        style={[
                            styles.ringLayer,
                            {
                                position: 'absolute',
                                top: offset,
                                left: offset,
                            },
                        ]}
                    >
                        <ProgressRing
                            progress={ring.progress}
                            size={ringSize}
                            strokeWidth={baseStrokeWidth}
                            color={ring.color || colors.rings[ring.type] || colors.rings.calories}
                            backgroundColor={ring.backgroundColor || `${ring.color || colors.rings.calories}20`}
                            animated
                        />
                    </View>
                );
            })}
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    valueContainer: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
    },
    value: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.metricSmall,
        color: colors.text.primary,
    },
    label: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        color: colors.text.secondary,
        marginTop: 2,
    },
    multiRingContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    ringLayer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default memo(ProgressRing);
