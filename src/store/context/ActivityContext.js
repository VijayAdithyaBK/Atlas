/**
 * ActivityContext
 *
 * Manages daily activity metrics (steps, water, heart rate, etc.)
 */

import React, { createContext, useContext, useReducer, useCallback, useMemo } from 'react';

// Initial state with mock data
const initialState = {
    today: {
        water: 1.8, // Liters
        steps: 6208,
        calories: 620.68,
        heartRate: 112, // BPM
        movingMinutes: 45,
        standingHours: 8,
        distance: 4.2, // km
    },
    goals: {
        water: 2.5,
        steps: 10000,
        calories: 500,
        movingMinutes: 60,
        standingHours: 12,
    },
    weeklyData: [
        { day: 'Mon', calories: 450, steps: 5200 },
        { day: 'Tue', calories: 520, steps: 6800 },
        { day: 'Wed', calories: 380, steps: 4200 },
        { day: 'Thu', calories: 620, steps: 7500 },
        { day: 'Fri', calories: 590, steps: 8200 },
        { day: 'Sat', calories: 480, steps: 5800 },
        { day: 'Sun', calories: 550, steps: 6500 },
    ],
    heartRateHistory: [
        { time: '8AM', value: 72 },
        { time: '10AM', value: 85 },
        { time: '12PM', value: 78 },
        { time: '2PM', value: 110 },
        { time: '4PM', value: 95 },
        { time: '6PM', value: 88 },
    ],
    isLoading: false,
    lastUpdated: new Date().toISOString(),
};

// Action types
const ACTIVITY_ACTIONS = {
    SET_LOADING: 'SET_LOADING',
    UPDATE_ACTIVITY: 'UPDATE_ACTIVITY',
    LOG_WATER: 'LOG_WATER',
    UPDATE_HEART_RATE: 'UPDATE_HEART_RATE',
    SYNC_DATA: 'SYNC_DATA',
    REFRESH: 'REFRESH',
};

// Reducer
function activityReducer(state, action) {
    switch (action.type) {
        case ACTIVITY_ACTIONS.SET_LOADING:
            return { ...state, isLoading: action.payload };
        case ACTIVITY_ACTIONS.UPDATE_ACTIVITY:
            return {
                ...state,
                today: { ...state.today, ...action.payload },
                lastUpdated: new Date().toISOString(),
            };
        case ACTIVITY_ACTIONS.LOG_WATER:
            return {
                ...state,
                today: {
                    ...state.today,
                    water: state.today.water + action.payload,
                },
            };
        case ACTIVITY_ACTIONS.UPDATE_HEART_RATE:
            return {
                ...state,
                today: { ...state.today, heartRate: action.payload },
                heartRateHistory: [
                    ...state.heartRateHistory.slice(-5),
                    { time: new Date().toLocaleTimeString(), value: action.payload },
                ],
            };
        case ACTIVITY_ACTIONS.SYNC_DATA:
            return {
                ...state,
                ...action.payload,
                lastUpdated: new Date().toISOString(),
            };
        case ACTIVITY_ACTIONS.REFRESH:
            return { ...state, lastUpdated: new Date().toISOString() };
        default:
            return state;
    }
}

// Create context
const ActivityContext = createContext(undefined);

/**
 * ActivityProvider Component
 */
export function ActivityProvider({ children }) {
    const [state, dispatch] = useReducer(activityReducer, initialState);

    // Log water intake
    const logWater = useCallback((amount) => {
        dispatch({ type: ACTIVITY_ACTIONS.LOG_WATER, payload: amount });
    }, []);

    // Update activity metrics
    const updateActivity = useCallback((metrics) => {
        dispatch({ type: ACTIVITY_ACTIONS.UPDATE_ACTIVITY, payload: metrics });
    }, []);

    // Simulate heart rate update (would come from device)
    const updateHeartRate = useCallback((bpm) => {
        dispatch({ type: ACTIVITY_ACTIONS.UPDATE_HEART_RATE, payload: bpm });
    }, []);

    // Sync data with server
    const syncData = useCallback(async () => {
        dispatch({ type: ACTIVITY_ACTIONS.SET_LOADING, payload: true });

        // Simulate API sync
        await new Promise(resolve => setTimeout(resolve, 1000));

        dispatch({ type: ACTIVITY_ACTIONS.SET_LOADING, payload: false });
        dispatch({ type: ACTIVITY_ACTIONS.REFRESH });
    }, []);

    // Calculate progress percentages
    const getProgress = useCallback(() => {
        const { today, goals } = state;
        return {
            water: Math.min((today.water / goals.water) * 100, 100),
            steps: Math.min((today.steps / goals.steps) * 100, 100),
            calories: Math.min((today.calories / goals.calories) * 100, 100),
            moving: Math.min((today.movingMinutes / goals.movingMinutes) * 100, 100),
            standing: Math.min((today.standingHours / goals.standingHours) * 100, 100),
        };
    }, [state]);

    // Memoize context value
    const value = useMemo(
        () => ({
            ...state,
            logWater,
            updateActivity,
            updateHeartRate,
            syncData,
            getProgress,
        }),
        [state, logWater, updateActivity, updateHeartRate, syncData, getProgress]
    );

    return (
        <ActivityContext.Provider value={value}>
            {children}
        </ActivityContext.Provider>
    );
}

/**
 * useActivity Hook
 */
export function useActivity() {
    const context = useContext(ActivityContext);
    if (context === undefined) {
        throw new Error('useActivity must be used within an ActivityProvider');
    }
    return context;
}

export default ActivityContext;
