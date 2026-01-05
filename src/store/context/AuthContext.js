/**
 * AuthContext
 *
 * Manages authentication state and user session.
 */

import React, { createContext, useContext, useReducer, useCallback, useMemo } from 'react';

// Initial state
const initialState = {
    isAuthenticated: false,
    isLoading: true,
    user: null,
    error: null,
};

// Action types
const AUTH_ACTIONS = {
    SET_LOADING: 'SET_LOADING',
    LOGIN_SUCCESS: 'LOGIN_SUCCESS',
    LOGIN_FAILURE: 'LOGIN_FAILURE',
    LOGOUT: 'LOGOUT',
    UPDATE_USER: 'UPDATE_USER',
    CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer
function authReducer(state, action) {
    switch (action.type) {
        case AUTH_ACTIONS.SET_LOADING:
            return { ...state, isLoading: action.payload };
        case AUTH_ACTIONS.LOGIN_SUCCESS:
            return {
                ...state,
                isAuthenticated: true,
                isLoading: false,
                user: action.payload,
                error: null,
            };
        case AUTH_ACTIONS.LOGIN_FAILURE:
            return {
                ...state,
                isAuthenticated: false,
                isLoading: false,
                error: action.payload,
            };
        case AUTH_ACTIONS.LOGOUT:
            return {
                ...state,
                isAuthenticated: false,
                user: null,
                error: null,
            };
        case AUTH_ACTIONS.UPDATE_USER:
            return {
                ...state,
                user: { ...state.user, ...action.payload },
            };
        case AUTH_ACTIONS.CLEAR_ERROR:
            return { ...state, error: null };
        default:
            return state;
    }
}

// Create context
const AuthContext = createContext(undefined);

// Mock user data for demo
const MOCK_USER = {
    id: '1',
    name: 'Joseph',
    email: 'joseph@example.com',
    avatar: null,
    createdAt: new Date().toISOString(),
};

/**
 * AuthProvider Component
 */
export function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Initialize auth state (check stored session)
    const initialize = useCallback(async () => {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

        // Simulate checking stored auth
        await new Promise(resolve => setTimeout(resolve, 1000));

        // For demo, start logged out
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
    }, []);

    // Login with email
    const loginWithEmail = useCallback(async (email, password) => {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Mock successful login
            dispatch({
                type: AUTH_ACTIONS.LOGIN_SUCCESS,
                payload: { ...MOCK_USER, email },
            });

            return { success: true };
        } catch (error) {
            dispatch({
                type: AUTH_ACTIONS.LOGIN_FAILURE,
                payload: 'Login failed. Please try again.',
            });
            return { success: false, error: error.message };
        }
    }, []);

    // Login with Google (decorative - simulated)
    const loginWithGoogle = useCallback(async () => {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

        await new Promise(resolve => setTimeout(resolve, 1000));

        dispatch({
            type: AUTH_ACTIONS.LOGIN_SUCCESS,
            payload: { ...MOCK_USER, provider: 'google' },
        });

        return { success: true };
    }, []);

    // Login with Apple (decorative - simulated)
    const loginWithApple = useCallback(async () => {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

        await new Promise(resolve => setTimeout(resolve, 1000));

        dispatch({
            type: AUTH_ACTIONS.LOGIN_SUCCESS,
            payload: { ...MOCK_USER, provider: 'apple' },
        });

        return { success: true };
    }, []);

    // Logout
    const logout = useCallback(async () => {
        dispatch({ type: AUTH_ACTIONS.LOGOUT });
    }, []);

    // Update user profile
    const updateUser = useCallback((updates) => {
        dispatch({ type: AUTH_ACTIONS.UPDATE_USER, payload: updates });
    }, []);

    // Clear error
    const clearError = useCallback(() => {
        dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
    }, []);

    // Memoize context value
    const value = useMemo(
        () => ({
            ...state,
            initialize,
            loginWithEmail,
            loginWithGoogle,
            loginWithApple,
            logout,
            updateUser,
            clearError,
        }),
        [state, initialize, loginWithEmail, loginWithGoogle, loginWithApple, logout, updateUser, clearError]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * useAuth Hook
 */
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;
