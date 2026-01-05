/**
 * Onboarding Screen
 *
 * 3-slide intro with swipeable pages.
 * Based on the pink/green/yellow onboarding designs.
 */

import React, { useState, useRef, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    FlatList,
    TouchableOpacity,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../../theme/colors';
import { fontFamily, fontSize } from '../../../theme/typography';
import { spacing, borderRadius } from '../../../theme/spacing';
import { Button, Icon } from '../../../components/common';

const { width } = Dimensions.get('window');

// Onboarding slides data
const SLIDES = [
    {
        id: '1',
        backgroundColor: '#FFCDD2', // Pink
        title: 'Fitness Tracker',
        subtitle: 'A fitness app that accurately monitors your steps and progress',
        iconName: 'running',
        iconColor: colors.rings.calories,
    },
    {
        id: '2',
        backgroundColor: colors.primary.green,
        title: 'Track Progress',
        subtitle: 'Monitor your daily activity and see your improvements over time',
        iconName: 'chart',
        iconColor: colors.rings.steps,
    },
    {
        id: '3',
        backgroundColor: colors.primary.yellow,
        title: 'Unleash Your Peak Performance',
        subtitle: 'Set goals, crush challenges, and achieve your fitness dreams',
        iconName: 'trophy',
        iconColor: colors.primary.cyan,
    },
];

export default function OnboardingScreen({ navigation }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const flatListRef = useRef(null);

    const handleScroll = useCallback((event) => {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const index = Math.round(scrollPosition / width);
        setActiveIndex(index);
    }, []);

    const goToNextSlide = useCallback(() => {
        if (activeIndex < SLIDES.length - 1) {
            flatListRef.current?.scrollToIndex({
                index: activeIndex + 1,
                animated: true,
            });
        } else {
            navigation.navigate('SignIn');
        }
    }, [activeIndex, navigation]);

    const handleSkip = useCallback(() => {
        navigation.navigate('SignIn');
    }, [navigation]);

    const renderSlide = useCallback(({ item }) => (
        <View style={[styles.slide, { backgroundColor: item.backgroundColor }]}>
            <View style={styles.logoContainer}>
                <View style={styles.logo}>
                    <Text style={styles.logoText}>A</Text>
                </View>
                <Text style={styles.brandName}>Atlas</Text>
            </View>

            <View style={styles.contentContainer}>
                <View style={styles.iconCircle}>
                    <Icon name={item.iconName} size={60} color={item.iconColor} strokeWidth={1.5} />
                </View>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
        </View>
    ), []);

    const renderPagination = () => (
        <View style={styles.pagination}>
            {SLIDES.map((_, index) => (
                <View
                    key={index}
                    style={[
                        styles.dot,
                        index === activeIndex && styles.dotActive,
                    ]}
                />
            ))}
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <FlatList
                ref={flatListRef}
                data={SLIDES}
                renderItem={renderSlide}
                keyExtractor={(item) => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                bounces={false}
            />

            <View style={styles.footer}>
                {renderPagination()}

                <View style={styles.buttonContainer}>
                    {activeIndex < SLIDES.length - 1 ? (
                        <>
                            <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
                                <Text style={styles.skipText}>Skip</Text>
                            </TouchableOpacity>
                            <Button
                                title="Next"
                                onPress={goToNextSlide}
                                variant="primary"
                                style={styles.nextButton}
                            />
                        </>
                    ) : (
                        <Button
                            title="Get Started"
                            onPress={goToNextSlide}
                            variant="primary"
                            fullWidth
                        />
                    )}
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },
    slide: {
        width,
        flex: 1,
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xxl,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        width: 40,
        height: 40,
        backgroundColor: colors.text.primary,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontFamily: fontFamily.bold,
        fontSize: 24,
        color: colors.text.inverse,
    },
    brandName: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.body1,
        color: colors.text.primary,
        marginLeft: spacing.sm,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 100,
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    title: {
        fontFamily: fontFamily.bold,
        fontSize: fontSize.h1,
        color: colors.text.primary,
        textAlign: 'center',
        marginBottom: spacing.md,
    },
    subtitle: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.body1,
        color: colors.text.secondary,
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: spacing.lg,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: spacing.xl,
        paddingBottom: spacing.xxl,
        backgroundColor: 'transparent',
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: spacing.xl,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.border.medium,
        marginHorizontal: 4,
    },
    dotActive: {
        width: 24,
        backgroundColor: colors.text.primary,
    },
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    skipButton: {
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
    },
    skipText: {
        fontFamily: fontFamily.medium,
        fontSize: fontSize.body1,
        color: colors.text.secondary,
    },
    nextButton: {
        minWidth: 120,
    },
});
