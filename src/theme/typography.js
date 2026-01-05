/**
 * Atlas Design System - Typography
 *
 * Font system using Manrope (Google Font)
 * Sizes and weights extracted from UI designs.
 */

import { Platform } from 'react-native';

// Font family configuration
// Using system fonts for now - Manrope can be added later via react-native-asset
export const fontFamily = {
    regular: Platform.select({
        ios: 'System',
        android: 'sans-serif',
        default: 'System',
    }),
    medium: Platform.select({
        ios: 'System',
        android: 'sans-serif-medium',
        default: 'System',
    }),
    semibold: Platform.select({
        ios: 'System',
        android: 'sans-serif-medium',
        default: 'System',
    }),
    bold: Platform.select({
        ios: 'System',
        android: 'sans-serif-bold',
        default: 'System',
    }),
};

// Font sizes (based on UI design specs)
export const fontSize = {
    // Display sizes
    display1: 48,
    display2: 40,

    // Heading sizes
    h1: 32,
    h2: 28,
    h3: 24,
    h4: 20,
    h5: 18,

    // Body sizes
    body1: 16,
    body2: 14,
    body3: 12,

    // Caption and small text
    caption: 11,
    small: 10,

    // Metric display (large numbers)
    metric: 36,
    metricSmall: 24,
};

// Line heights
export const lineHeight = {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
    loose: 1.8,
};

// Letter spacing
export const letterSpacing = {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
};

// Pre-defined text styles
export const textStyles = {
    // Display
    display1: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.display1,
        lineHeight: fontSize.display1 * lineHeight.tight,
        letterSpacing: letterSpacing.tight,
    },
    display2: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.display2,
        lineHeight: fontSize.display2 * lineHeight.tight,
        letterSpacing: letterSpacing.tight,
    },

    // Headings
    h1: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h1,
        lineHeight: fontSize.h1 * lineHeight.tight,
    },
    h2: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h2,
        lineHeight: fontSize.h2 * lineHeight.tight,
    },
    h3: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.h3,
        lineHeight: fontSize.h3 * lineHeight.normal,
    },
    h4: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.h4,
        lineHeight: fontSize.h4 * lineHeight.normal,
    },
    h5: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.h5,
        lineHeight: fontSize.h5 * lineHeight.normal,
    },

    // Body
    body1: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body1,
        lineHeight: fontSize.body1 * lineHeight.relaxed,
    },
    body2: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body2,
        lineHeight: fontSize.body2 * lineHeight.relaxed,
    },
    body3: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        lineHeight: fontSize.body3 * lineHeight.relaxed,
    },

    // Caption
    caption: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.caption,
        lineHeight: fontSize.caption * lineHeight.normal,
    },

    // Metrics (for displaying numbers)
    metric: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.metric,
        lineHeight: fontSize.metric * lineHeight.tight,
    },
    metricSmall: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.metricSmall,
        lineHeight: fontSize.metricSmall * lineHeight.tight,
    },

    // Button text
    button: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.body1,
        lineHeight: fontSize.body1 * lineHeight.normal,
        letterSpacing: letterSpacing.wide,
    },
    buttonSmall: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body2,
        lineHeight: fontSize.body2 * lineHeight.normal,
    },

    // Labels
    label: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body3,
        lineHeight: fontSize.body3 * lineHeight.normal,
        letterSpacing: letterSpacing.wide,
    },
};

export default {
    fontFamily,
    fontSize,
    lineHeight,
    letterSpacing,
    textStyles,
};
