# Atlas - Fitness Tracking Mobile Application

<p align="center">
  <strong>Production-grade React Native fitness tracker</strong><br>
  Built with performance, scalability, and product thinking at the core
</p>

---

## 🚀 A Note on My Journey

> "The only way to do great work is to love what you do."

I built **Atlas** to demonstrate that a **self-taught developer** can architect and ship production-grade mobile software. 

This project isn't just a fitness tracker; it's a testament to the power of continuous learning. Starting from scratch, I dove deep into the React Native ecosystem, mastering complex animations, state management patterns, and system design principles.

Everything you see here—from the fluid 60fps animations to the scalable folder structure—was built with a singular focus: **quality**. I wanted to prove that with enough passion and grit, one can build applications that stand shoulder-to-shoulder with those from large engineering teams.

---

## Overview

Atlas is a comprehensive fitness tracking mobile application built with React Native, targeting both iOS and Android platforms. The app features an intuitive UI based on approved designs, with a focus on real-world engineering patterns and production readiness.

### Key Features

- **Activity Dashboard** - Multi-ring progress visualization (Calories, Steps, Moving, Standing)
- **Daily Tracking** - Water intake, heart rate, step counting with weekly statistics
- **Workout Management** - Exercise progress, muscle group targeting, training sessions
- **Challenges** - Goal-setting with weekly progress rings and sleep quality monitoring
- **Profile & Settings** - Cloud sync, notifications, device configuration

---

## Quick Start

### Prerequisites

- Node.js >= 20
- npm or yarn
- React Native CLI
- Android Studio (for Android) or Xcode (for iOS)

### Installation

```bash
# Navigate to project directory
cd Atlas

# Install dependencies
npm install

# iOS only: Install pods
cd ios && pod install && cd ..

# Run on Android
npm run android

# Run on iOS
npm run ios
```

---

## Architecture

### Folder Structure

```
Atlas/
├── src/
│   ├── api/                    # API client and mock data
│   ├── components/             # Reusable UI components
│   │   ├── common/             # Button, Card, Input, Toggle
│   │   ├── charts/             # ProgressRing, BarChart, SleepBar
│   │   ├── metrics/            # MetricCard, MetricPill, WeeklyCalendar
│   │   └── layout/             # Screen, Header
│   ├── features/               # Feature-based modules
│   │   ├── auth/               # Onboarding, SignIn
│   │   ├── home/               # Dashboard
│   │   ├── activity/           # My Activity
│   │   ├── workout/            # Workout screens
│   │   ├── challenge/          # Challenges
│   │   └── profile/            # Profile, Settings
│   ├── hooks/                  # Custom React hooks
│   ├── navigation/             # Navigation configuration
│   ├── services/               # Business logic
│   ├── store/context/          # State management (Context API)
│   ├── theme/                  # Design system tokens
│   └── utils/                  # Utility functions
└── assets/                     # Fonts, images, icons
```

### Design Decisions

| Decision                  | Reasoning                                             |
| ------------------------- | ----------------------------------------------------- |
| **Context API**           | Sufficient for app scope; avoids Redux complexity     |
| **Feature-based folders** | Scales better; keeps related code together            |
| **SVG charts**            | Resolution-independent, smooth animations             |
| **Memoization**           | Prevent unnecessary re-renders for performance        |
| **Mock API layer**        | Enables parallel development; easy swap for real APIs |

### State Management

| Context           | Purpose                                       |
| ----------------- | --------------------------------------------- |
| `AuthContext`     | User authentication, login/logout             |
| `ActivityContext` | Daily metrics, weekly data, progress          |
| `SettingsContext` | App preferences with AsyncStorage persistence |

---

## Design System

### Colors

```javascript
colors: {
  primary: { yellow: '#FFF4A6', green: '#DCFBE5', cyan: '#B2E5E5', blue: '#DCE7FF' },
  rings: { calories: '#FF6B6B', steps: '#4ECDC4', moving: '#45B7D1', standing: '#96E6A1' },
  text: { primary: '#1A1A1A', secondary: '#666666', muted: '#999999' }
}
```

### Typography

- **Font**: Manrope (Regular, Medium, Semibold, Bold)
- **Heading**: 32px (H1), 28px (H2), 24px (H3)
- **Body**: 16px (Body1), 14px (Body2), 12px (Body3)

---

## Performance Optimizations

1. **React.memo** - All components wrapped for shallow comparison
2. **useCallback/useMemo** - Expensive computations cached
3. **FlatList** - Virtualized list rendering for efficient scrolling
4. **Animated API** - Native driver where possible for 60fps animations
5. **Context splitting** - Separate contexts prevent unnecessary re-renders

---

## Platform Considerations

### iOS
- Safe area handling with `react-native-safe-area-context`
- iOS-style navigation headers
- Haptic feedback on interactions

### Android
- Material Design elevation/shadows
- Android back button handling
- Status bar styling

---

## Testing

```bash
# Run unit tests
npm test

# Run with coverage
npm test -- --coverage
```

---

## What Would Change at Scale

### For 100k+ Users

1. **Backend integration** - Replace mock API with REST/GraphQL
2. **Real-time sync** - WebSocket for live data updates
3. **Push notifications** - FCM/APNs integration
4. **Analytics** - Firebase/Mixpanel for user behavior
5. **Crash reporting** - Sentry or Bugsnag
6. **A/B testing** - Feature flags for experiments
7. **CDN** - Image optimization and caching

### V2 Features

- HealthKit/Google Fit integration
- Watch app companion
- Social features (challenges with friends)

- Dark mode theme

---

## Collaboration Notes

### Working with Designers
- Component library maps 1:1 with Figma components
- Design tokens in `/theme` match design system specs
- PR reviews include visual diffs

### Working with Backend
- API contracts defined in `/api/endpoints.js`
- Mock data structure matches expected API response
- Error handling follows REST conventions

### Working with Product
- Feature modules enable independent releases
- Analytics hooks at screen boundaries
- Accessibility built into base components

---

## License

MIT

---

<p align="center">
  <i>⚡ Crafted by Vijay Adithya B K</i>
</p>
