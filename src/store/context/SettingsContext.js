/**
 * SettingsContext
 *
 * Manages app settings and preferences.
 */

import React, { createContext, useContext, useReducer, useCallback, useMemo, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SETTINGS_STORAGE_KEY = '@atlas_settings';

// Initial state
const initialState = {
    country: 'United States',
    deviceMAC: '2E:E5:4D:38:8A:F8',
    syncEnabled: true,
    notifications: true,
    connectionAlerts: true,
    phoneCalls: false,
    theme: 'light',
    units: 'metric', // 'metric' | 'imperial'
    isLoading: true,
};

// Action types
const SETTINGS_ACTIONS = {
    SET_LOADING: 'SET_LOADING',
    LOAD_SETTINGS: 'LOAD_SETTINGS',
    UPDATE_SETTING: 'UPDATE_SETTING',
    RESET_SETTINGS: 'RESET_SETTINGS',
};

// Reducer
function settingsReducer(state, action) {
    switch (action.type) {
        case SETTINGS_ACTIONS.SET_LOADING:
            return { ...state, isLoading: action.payload };
        case SETTINGS_ACTIONS.LOAD_SETTINGS:
            return { ...state, ...action.payload, isLoading: false };
        case SETTINGS_ACTIONS.UPDATE_SETTING:
            return { ...state, [action.payload.key]: action.payload.value };
        case SETTINGS_ACTIONS.RESET_SETTINGS:
            return { ...initialState, isLoading: false };
        default:
            return state;
    }
}

// Create context
const SettingsContext = createContext(undefined);

/**
 * SettingsProvider Component
 */
export function SettingsProvider({ children }) {
    const [state, dispatch] = useReducer(settingsReducer, initialState);

    // Load settings from storage on mount
    useEffect(() => {
        loadSettings();
    }, []);

    // Persist settings when they change
    useEffect(() => {
        if (!state.isLoading) {
            saveSettings();
        }
    }, [state]);

    // Load settings from AsyncStorage
    const loadSettings = useCallback(async () => {
        try {
            const stored = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                dispatch({ type: SETTINGS_ACTIONS.LOAD_SETTINGS, payload: parsed });
            } else {
                dispatch({ type: SETTINGS_ACTIONS.SET_LOADING, payload: false });
            }
        } catch (error) {
            console.error('Failed to load settings:', error);
            dispatch({ type: SETTINGS_ACTIONS.SET_LOADING, payload: false });
        }
    }, []);

    // Save settings to AsyncStorage
    const saveSettings = useCallback(async () => {
        try {
            const { isLoading, ...settingsToSave } = state;
            await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settingsToSave));
        } catch (error) {
            console.error('Failed to save settings:', error);
        }
    }, [state]);

    // Update a single setting
    const updateSetting = useCallback((key, value) => {
        dispatch({ type: SETTINGS_ACTIONS.UPDATE_SETTING, payload: { key, value } });
    }, []);

    // Toggle boolean settings
    const toggleSetting = useCallback((key) => {
        dispatch({
            type: SETTINGS_ACTIONS.UPDATE_SETTING,
            payload: { key, value: !state[key] },
        });
    }, [state]);

    // Reset all settings
    const resetSettings = useCallback(async () => {
        await AsyncStorage.removeItem(SETTINGS_STORAGE_KEY);
        dispatch({ type: SETTINGS_ACTIONS.RESET_SETTINGS });
    }, []);

    // Memoize context value
    const value = useMemo(
        () => ({
            ...state,
            updateSetting,
            toggleSetting,
            resetSettings,
        }),
        [state, updateSetting, toggleSetting, resetSettings]
    );

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
}

/**
 * useSettings Hook
 */
export function useSettings() {
    const context = useContext(SettingsContext);
    if (context === undefined) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
}

export default SettingsContext;
