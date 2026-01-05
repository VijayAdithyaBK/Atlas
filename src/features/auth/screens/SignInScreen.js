/**
 * Sign In Screen
 *
 * Dark-themed login with Google/Apple OAuth buttons and email form.
 * Based on the dark sign-in UI design.
 */

import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../../theme/colors';
import { fontFamily, fontSize } from '../../../theme/typography';
import { spacing, borderRadius } from '../../../theme/spacing';
import { Button, Input } from '../../../components/common';
import { useAuth } from '../../../store/context';

export default function SignInScreen({ navigation }) {
    const { loginWithEmail, loginWithGoogle, loginWithApple, isLoading, error } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [formError, setFormError] = useState('');

    const validateForm = useCallback(() => {
        if (!email.trim()) {
            setFormError('Please enter your email address');
            return false;
        }
        if (!password.trim()) {
            setFormError('Please enter your password');
            return false;
        }
        if (!email.includes('@')) {
            setFormError('Please enter a valid email address');
            return false;
        }
        setFormError('');
        return true;
    }, [email, password]);

    const handleEmailLogin = useCallback(async () => {
        if (!validateForm()) return;

        const result = await loginWithEmail(email, password);
        if (!result.success) {
            setFormError(result.error || 'Login failed');
        }
    }, [email, password, loginWithEmail, validateForm]);

    const handleGoogleLogin = useCallback(async () => {
        await loginWithGoogle();
    }, [loginWithGoogle]);

    const handleAppleLogin = useCallback(async () => {
        await loginWithApple();
    }, [loginWithApple]);

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Logo */}
                    <View style={styles.logoContainer}>
                        <View style={styles.logo}>
                            <Text style={styles.logoText}>F</Text>
                        </View>
                    </View>

                    {/* Title */}
                    <Text style={styles.title}>Sign in to your account</Text>

                    {/* OAuth Buttons */}
                    <View style={styles.oauthContainer}>
                        <TouchableOpacity
                            style={styles.oauthButton}
                            onPress={handleGoogleLogin}
                            disabled={isLoading}
                        >
                            <Text style={styles.oauthIcon}>🔵</Text>
                            <Text style={styles.oauthText}>Sign in with Google</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.oauthButton}
                            onPress={handleAppleLogin}
                            disabled={isLoading}
                        >
                            <Text style={styles.oauthIcon}>🍎</Text>
                            <Text style={styles.oauthText}>Sign in with Apple</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Divider */}
                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>or continue with</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* Email Form */}
                    <View style={styles.formContainer}>
                        <Input
                            label="Email address"
                            placeholder="Enter your email"
                            value={email}
                            onChangeText={setEmail}
                            type="email"
                            style={styles.input}
                        />

                        <Input
                            label="Password"
                            placeholder="Enter your password"
                            value={password}
                            onChangeText={setPassword}
                            type="password"
                            style={styles.input}
                        />

                        {(formError || error) && (
                            <Text style={styles.errorText}>{formError || error}</Text>
                        )}

                        <Button
                            title={isLoading ? 'Signing in...' : 'Sign In'}
                            onPress={handleEmailLogin}
                            variant="primary"
                            fullWidth
                            loading={isLoading}
                            disabled={isLoading}
                            style={styles.submitButton}
                        />
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Don't have an account? </Text>
                        <TouchableOpacity>
                            <Text style={styles.footerLink}>Sign up</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.dark,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xxl,
        paddingBottom: spacing.xl,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: spacing.xxl,
    },
    logo: {
        width: 60,
        height: 60,
        backgroundColor: colors.primary.cyan,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontFamily: fontFamily.bold,
        fontSize: 32,
        color: colors.text.primary,
    },
    title: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h2,
        color: colors.text.inverse,
        textAlign: 'center',
        marginBottom: spacing.xxl,
    },
    oauthContainer: {
        gap: spacing.md,
        marginBottom: spacing.xl,
    },
    oauthButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background.primary,
        paddingVertical: spacing.lg,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.lg,
    },
    oauthIcon: {
        fontSize: 20,
        marginRight: spacing.sm,
    },
    oauthText: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body1,
        color: colors.text.primary,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: spacing.xl,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: colors.border.dark,
    },
    dividerText: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.text.muted,
        marginHorizontal: spacing.md,
    },
    formContainer: {
        marginBottom: spacing.xl,
    },
    input: {
        marginBottom: spacing.lg,
    },
    errorText: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body3,
        color: colors.status.error,
        marginBottom: spacing.md,
        textAlign: 'center',
    },
    submitButton: {
        marginTop: spacing.md,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 'auto',
    },
    footerText: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body2,
        color: colors.text.muted,
    },
    footerLink: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body2,
        color: colors.primary.cyan,
    },
});
