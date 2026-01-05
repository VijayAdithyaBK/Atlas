/**
 * Icon Component
 *
 * Custom SVG icons for Atlas app.
 * Uses react-native-svg for crisp, scalable icons.
 */

import React from 'react';
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';
import { colors } from '../../theme/colors';

const DEFAULT_SIZE = 24;
const DEFAULT_COLOR = colors.text.primary;

/**
 * Icon paths - Simple, clean SVG paths
 */
const icons = {
    // Navigation icons
    home: {
        viewBox: '0 0 24 24',
        path: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z',
        fill: false,
    },
    homeFilled: {
        viewBox: '0 0 24 24',
        path: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z',
        fill: true,
    },
    activity: {
        viewBox: '0 0 24 24',
        path: 'M22 12h-4l-3 9L9 3l-3 9H2',
        fill: false,
    },
    activityFilled: {
        viewBox: '0 0 24 24',
        path: 'M22 12h-4l-3 9L9 3l-3 9H2',
        fill: false,
        strokeWidth: 2.5,
    },
    star: {
        viewBox: '0 0 24 24',
        path: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
        fill: false,
    },
    starFilled: {
        viewBox: '0 0 24 24',
        path: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
        fill: true,
    },
    heart: {
        viewBox: '0 0 24 24',
        path: 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z',
        fill: false,
    },
    heartFilled: {
        viewBox: '0 0 24 24',
        path: 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z',
        fill: true,
    },
    user: {
        viewBox: '0 0 24 24',
        path: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
        fill: false,
    },
    userFilled: {
        viewBox: '0 0 24 24',
        paths: [
            { d: 'M12 11a4 4 0 100-8 4 4 0 000 8z', fill: true },
            { d: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', fill: false },
        ],
    },

    // UI icons
    bell: {
        viewBox: '0 0 24 24',
        path: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0',
        fill: false,
    },
    settings: {
        viewBox: '0 0 24 24',
        path: 'M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z',
        fill: false,
    },
    clock: {
        viewBox: '0 0 24 24',
        path: 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 6v6l4 2',
        fill: false,
    },
    arrowRight: {
        viewBox: '0 0 24 24',
        path: 'M5 12h14M12 5l7 7-7 7',
        fill: false,
    },
    arrowUp: {
        viewBox: '0 0 24 24',
        path: 'M12 19V5M5 12l7-7 7 7',
        fill: false,
    },
    expand: {
        viewBox: '0 0 24 24',
        path: 'M7 17L17 7M17 7H7M17 7v10',
        fill: false,
    },
    chevronRight: {
        viewBox: '0 0 24 24',
        path: 'M9 18l6-6-6-6',
        fill: false,
    },
    chevronDown: {
        viewBox: '0 0 24 24',
        path: 'M6 9l6 6 6-6',
        fill: false,
    },
    plus: {
        viewBox: '0 0 24 24',
        path: 'M12 5v14M5 12h14',
        fill: false,
    },

    // Metric icons
    fire: {
        viewBox: '0 0 24 24',
        path: 'M12 22c4.97 0 9-4.03 9-9 0-3.53-2.04-6.58-5-8.05 0 2.55-2.03 4.55-4 6.05-1.97-1.5-4-3.5-4-6.05-2.96 1.47-5 4.52-5 8.05 0 4.97 4.03 9 9 9z',
        fill: true,
    },
    footprints: {
        viewBox: '0 0 24 24',
        path: 'M4 16v-2a4 4 0 014-4h0a4 4 0 014 4v2M14 10v-2a4 4 0 014-4h0a4 4 0 014 4v2',
        fill: false,
    },
    running: {
        viewBox: '0 0 24 24',
        paths: [
            { d: 'M13 4a2 2 0 100-4 2 2 0 000 4z', fill: true },
            { d: 'M5.75 8.5L9 12l-3 3 1.5 1.5L12 12l-2-2.5 3-1.5 2 3.5 3-1-.5-1.5-2 .5-2.5-4-2.5 1L5.75 8.5z', fill: true },
        ],
    },
    walking: {
        viewBox: '0 0 24 24',
        paths: [
            { d: 'M12 4a2 2 0 100-4 2 2 0 000 4z', fill: true },
            { d: 'M14 22l-2-8-3 3v5H7v-6l4-4-1-3-4 2v4H4V9l6-3 2 5 4-1v12h-2z', fill: true },
        ],
    },
    standing: {
        viewBox: '0 0 24 24',
        paths: [
            { d: 'M12 4a2 2 0 100-4 2 2 0 000 4z', fill: true },
            { d: 'M9 22V12H7v-2a5 5 0 0110 0v2h-2v10h-2v-7h-2v7H9z', fill: true },
        ],
    },
    water: {
        viewBox: '0 0 24 24',
        path: 'M12 2.69l5.66 5.66a8 8 0 11-11.31 0L12 2.69z',
        fill: true,
    },
    moon: {
        viewBox: '0 0 24 24',
        path: 'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z',
        fill: false,
    },
    heartPulse: {
        viewBox: '0 0 24 24',
        path: 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z M4 12h3l2-3 3 6 2-3h6',
        fill: false,
    },

    // Activity icons
    cycling: {
        viewBox: '0 0 24 24',
        paths: [
            { d: 'M5.5 17a4.5 4.5 0 100-9 4.5 4.5 0 000 9z', fill: false },
            { d: 'M18.5 17a4.5 4.5 0 100-9 4.5 4.5 0 000 9z', fill: false },
            { d: 'M12 12l-3.5 5L5.5 12.5M12 12l3.5 5L18.5 12.5M12 12V6l3 1', fill: false },
            { d: 'M15 3a2 2 0 100-4 2 2 0 000 4z', fill: true },
        ],
    },
    swimming: {
        viewBox: '0 0 24 24',
        path: 'M2 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0M5 12l3 3 5-6 5 4M14 4a2 2 0 100-4 2 2 0 000 4z',
        fill: false,
    },

    // Other icons
    target: {
        viewBox: '0 0 24 24',
        path: 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 18a6 6 0 100-12 6 6 0 000 12z M12 14a2 2 0 100-4 2 2 0 000 4z',
        fill: false,
    },
    trophy: {
        viewBox: '0 0 24 24',
        path: 'M6 9H4a2 2 0 01-2-2V5a2 2 0 012-2h2M18 9h2a2 2 0 002-2V5a2 2 0 00-2-2h-2M6 3h12v8a6 6 0 01-12 0V3zM9 21h6M12 17v4',
        fill: false,
    },
    chart: {
        viewBox: '0 0 24 24',
        path: 'M18 20V10M12 20V4M6 20v-6',
        fill: false,
    },
    dumbbell: {
        viewBox: '0 0 24 24',
        path: 'M6 5v14M18 5v14M6 12h12M2 8v8M22 8v8M4 6h4M4 18h4M16 6h4M16 18h4',
        fill: false,
    },
};

/**
 * Icon Component
 */
export default function Icon({
    name,
    size = DEFAULT_SIZE,
    color = DEFAULT_COLOR,
    strokeWidth = 2,
    style,
}) {
    const iconData = icons[name];

    if (!iconData) {
        console.warn(`Icon "${name}" not found`);
        return null;
    }

    const { viewBox, path, paths, fill, strokeWidth: customStrokeWidth } = iconData;
    const finalStrokeWidth = customStrokeWidth || strokeWidth;

    return (
        <Svg
            width={size}
            height={size}
            viewBox={viewBox}
            style={style}
        >
            {paths ? (
                // Multiple paths
                paths.map((p, index) => (
                    <Path
                        key={index}
                        d={p.d}
                        fill={p.fill ? color : 'none'}
                        stroke={p.fill ? 'none' : color}
                        strokeWidth={p.fill ? 0 : finalStrokeWidth}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                ))
            ) : (
                // Single path
                <Path
                    d={path}
                    fill={fill ? color : 'none'}
                    stroke={fill ? 'none' : color}
                    strokeWidth={fill ? 0 : finalStrokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            )}
        </Svg>
    );
}

// Export icon names for autocomplete
export const iconNames = Object.keys(icons);
