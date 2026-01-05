/**
 * Atlas Design System - Theme Index
 *
 * Central export for all theme tokens.
 */

import colors from './colors';
import typography, {
    fontFamily,
    fontSize,
    lineHeight,
    letterSpacing,
    textStyles,
} from './typography';
import spacingModule, {
    spacing,
    borderRadius,
    shadows,
    zIndex,
    layout,
} from './spacing';

// Combined theme object
export const theme = {
    colors,
    fontFamily,
    fontSize,
    lineHeight,
    letterSpacing,
    textStyles,
    spacing,
    borderRadius,
    shadows,
    zIndex,
    layout,
};

// Named exports for convenience
export {
    colors,
    fontFamily,
    fontSize,
    lineHeight,
    letterSpacing,
    textStyles,
    spacing,
    borderRadius,
    shadows,
    zIndex,
    layout,
};

export default theme;
