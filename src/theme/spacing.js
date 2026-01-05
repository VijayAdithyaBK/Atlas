/**
 * Atlas Design System - Spacing
 *
 * Consistent spacing scale for margins, paddings, and gaps.
 * Based on 4px base unit.
 */

// Base unit for spacing (4px)
const BASE = 4;

// Spacing scale
export const spacing = {
    // Micro spacing
    xs: BASE,        // 4px
    sm: BASE * 2,    // 8px
    md: BASE * 3,    // 12px
    lg: BASE * 4,    // 16px
    xl: BASE * 5,    // 20px
    xxl: BASE * 6,   // 24px

    // Layout spacing
    section: BASE * 8,   // 32px
    page: BASE * 10,     // 40px

    // Component-specific
    cardPadding: BASE * 4,      // 16px
    cardRadius: BASE * 4,       // 16px
    buttonPadding: BASE * 3,    // 12px
    buttonRadius: BASE * 2,     // 8px
    inputPadding: BASE * 3,     // 12px
    inputRadius: BASE * 2,      // 8px

    // Screen padding
    screenHorizontal: BASE * 5, // 20px
    screenVertical: BASE * 4,   // 16px
};

// Border radius
export const borderRadius = {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 9999,
};

// Shadow styles
export const shadows = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 1,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 5,
    },
    xl: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 8,
    },
};

// Z-index layers
export const zIndex = {
    base: 0,
    dropdown: 10,
    modal: 100,
    toast: 200,
    tooltip: 300,
};

// Layout constants
export const layout = {
    // Screen dimensions helpers
    tabBarHeight: 80,
    headerHeight: 56,
    statusBarHeight: 44, // Will be overridden by SafeAreaInsets

    // Content width
    maxContentWidth: 500,

    // Grid
    gridGutter: spacing.lg,
    columns: 2,
};

export default {
    spacing,
    borderRadius,
    shadows,
    zIndex,
    layout,
};
