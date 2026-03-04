# English Conversation Practice App - Design Plan

## Overview
A mobile app designed to help users practice English conversation through structured sentence groups. Users can view sentences, toggle translations, and access detailed explanations—all optimized for mobile portrait orientation and one-handed usage.

## Screen List

### 1. **Home Screen (Sentence List)**
- Displays a list of sentence groups organized by difficulty level (Beginner, Intermediate, Advanced)
- Each sentence group shows a preview of the first sentence
- Tap to navigate to the sentence detail screen
- Pull-to-refresh to reload content
- Search/filter functionality to find specific sentence groups

### 2. **Sentence Detail Screen**
- Shows all sentences within a selected sentence group
- Each sentence card displays:
  - English sentence (primary)
  - Toggle button to reveal translation
  - Toggle button to reveal explanation
  - Audio playback button (optional, for pronunciation)
- Vertical scrolling through sentences
- Navigation buttons to move between sentence groups
- Progress indicator showing current position in the group

### 3. **Settings Screen**
- Toggle dark/light mode
- Adjust text size (for readability)
- Select native language for translations (English, Spanish, French, etc.)
- Reset progress/history
- About app information

## Primary Content and Functionality

### Sentence Card Structure
Each sentence card contains:
- **English Sentence**: Main learning content, displayed prominently
- **Translation**: Hidden by default, revealed on tap
- **Explanation**: Grammar tips, usage context, or common mistakes—revealed on tap
- **Difficulty Badge**: Visual indicator (Beginner/Intermediate/Advanced)
- **Category Tag**: Optional tag (e.g., "Greetings", "Business", "Daily Life")

### Sentence Groups
Organized by:
- **Difficulty Level**: Beginner → Intermediate → Advanced
- **Category**: Greetings, Daily Conversation, Business, Travel, etc.
- **Frequency**: Most common sentences first

## Key User Flows

### Flow 1: Browse and Learn
1. User opens app → Home screen displays sentence groups
2. User taps a sentence group → Sentence Detail screen loads
3. User reads English sentence
4. User taps "Show Translation" → Translation appears below
5. User taps "Show Explanation" → Grammar/usage explanation appears
6. User swipes or scrolls to next sentence → Repeats steps 3-5
7. User navigates back to Home screen

### Flow 2: Search for Specific Content
1. User opens app → Home screen
2. User taps search icon → Search field appears
3. User types keyword (e.g., "greetings") → Filtered results display
4. User taps result → Sentence Detail screen loads
5. User practices sentences in that group

### Flow 3: Adjust Settings
1. User taps Settings tab → Settings screen loads
2. User toggles dark mode, adjusts text size, or changes language
3. Changes persist across app sessions
4. User returns to Home screen

## Color Choices

### Brand Palette
- **Primary Color**: `#0a7ea4` (Teal/Blue) - Used for buttons, highlights, and interactive elements
- **Background**: `#ffffff` (Light) / `#151718` (Dark) - Screen backgrounds
- **Surface**: `#f5f5f5` (Light) / `#1e2022` (Dark) - Card backgrounds
- **Foreground**: `#11181C` (Light) / `#ECEDEE` (Dark) - Primary text
- **Muted**: `#687076` (Light) / `#9BA1A6` (Dark) - Secondary text
- **Border**: `#E5E7EB` (Light) / `#334155` (Dark) - Dividers and borders
- **Success**: `#22C55E` (Light) / `#4ADE80` (Dark) - Confirmation states
- **Warning**: `#F59E0B` (Light) / `#FBBF24` (Dark) - Alerts
- **Error**: `#EF4444` (Light) / `#F87171` (Dark) - Error states

### Usage
- Buttons and interactive elements: Primary color
- Card backgrounds: Surface color
- Text: Foreground for primary, Muted for secondary
- Dividers: Border color
- Sentence difficulty badges: Color-coded (Green for Beginner, Orange for Intermediate, Red for Advanced)

## Interaction Patterns

### Press Feedback
- **Buttons**: Scale (0.97) + haptic feedback on tap
- **Cards/List Items**: Opacity (0.7) on press
- **Toggle Buttons**: Opacity (0.6) on press

### Animations
- **Card Transitions**: Subtle fade-in when translation/explanation appears (250ms)
- **Screen Transitions**: Slide from right (standard navigation)
- **Pull-to-Refresh**: Standard iOS/Android refresh indicator

## Layout Specifications

### Safe Area & Notch Handling
- Use `ScreenContainer` component for all screens
- Content respects safe area (notch, home indicator)
- Tab bar positioned at bottom with proper spacing

### Typography
- **Headings**: 24-28px, bold, foreground color
- **Body Text**: 16px, regular, foreground color
- **Secondary Text**: 14px, regular, muted color
- **Small Labels**: 12px, regular, muted color
- **Line Height**: 1.5× font size for readability

### Spacing
- **Screen Padding**: 16px horizontal, 12px vertical
- **Card Spacing**: 12px between cards
- **Internal Card Padding**: 16px
- **Icon Size**: 24px for tab bar, 20px for inline actions

## Mobile-First Considerations

### Portrait Orientation (9:16)
- Single column layout for all screens
- Vertical scrolling for content
- Bottom tab bar for navigation
- Touch targets minimum 44×44pt for accessibility

### One-Handed Usage
- Interactive elements positioned in lower half of screen when possible
- Avoid top-right corner for critical actions
- Swipe gestures for navigation (optional enhancement)

### Performance
- Lazy load sentence groups (load on demand)
- Cache translations and explanations
- Optimize images and assets
- Use FlatList for sentence lists (not ScrollView with .map())

## Future Enhancements
- Audio pronunciation playback
- User progress tracking
- Spaced repetition scheduling
- Flashcard mode
- Quiz/assessment features
- User accounts for cross-device sync
