# Canto Buddy · 心聲伙伴

A calm, bilingual (English + Traditional Chinese + Cantonese romanization) mental health–aware language buddy for newcomers in Hong Kong.

## 🎯 Purpose

Canto Buddy helps newcomers to Hong Kong practice Cantonese in a safe, supportive environment. We understand that moving to a new place can be challenging, both linguistically and emotionally. Our goal is to provide a non-judgmental space where you can build confidence at your own pace.

## ✨ Features

- **🏠 Home Screen**: Quick mood check, primary chat CTA, scenario cards, and daily Cantonese phrases
- **💬 Chat Interface**: Bilingual AI buddy with Cantonese, Jyutping, and English translation
- **🎭 Scenario Practice**: Role-play real-life situations (ordering food, asking directions, meeting people)
- **📝 Mood Journal**: Optional mood tracking with calendar view
- **⚙️ Settings**: Language preferences, privacy controls, and safety resources

## 🎨 Design Principles

- **Minimal, breathable layout**: Low cognitive load, calming visuals
- **Calming colors**: Soft pastels with gentle teal accent
- **Friendly typography**: Large, readable sans-serif fonts
- **Empathetic tone**: Non-judgmental, supportive copy
- **Accessibility**: WCAG AA compliant, screen reader friendly

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Buttons.tsx
│   ├── Card.tsx
│   ├── Chip.tsx
│   ├── ChatBubble.tsx
│   ├── MoodSelector.tsx
│   ├── ScenarioCard.tsx
│   └── BottomNav.tsx
├── screens/            # Main application screens
│   ├── SplashScreen.tsx
│   ├── OnboardingScreen.tsx
│   ├── HomeScreen.tsx
│   ├── ChatScreen.tsx
│   ├── ScenariosScreen.tsx
│   ├── ScenarioDetailScreen.tsx
│   ├── MeScreen.tsx
│   └── MoodJournalScreen.tsx
├── App.tsx             # Main app with routing
├── index.tsx           # Entry point
└── index.css           # Global styles with Tailwind
```

## 🎨 Design System

### Colors

- **Primary**: `#36B8B8` (calm teal)
- **Primary Soft**: `#E5F6F6`
- **Background**: `#F8FAFD`
- **Text Main**: `#111827`
- **Text Soft**: `#6B7280`
- **Accent Soft**: `#FFE4D6` (warm peach)
- **Danger**: `#EF4444`

### Components

All components follow calm, minimal design with:
- Large tap targets (min 44px)
- Soft shadows and rounded corners
- Subtle transitions
- High contrast for accessibility

## 🌐 Navigation

Bottom navigation with 4 tabs:
1. **Home** - Greeting, mood check, quick actions
2. **Chat** - Core bilingual AI chat interface
3. **Scenarios** - Role-play practice scenarios
4. **Me** - Profile, settings, privacy, safety

## 🔒 Safety & Privacy

- Clear disclaimer: "I'm an AI buddy, not a doctor"
- Prominent links to Hong Kong mental health resources
- User data deletion controls
- Optional mood tracking

## 📱 Mobile-First

Designed for mobile devices with responsive layout that scales to desktop. Optimized for touch interactions with generous spacing and large interactive elements.

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Create React App** for tooling

## 🤝 Contributing

This is a demonstration project showcasing calm, mental health-aware UX design principles for language learning applications.

## 📄 License

This project is for educational and demonstration purposes.

---

**Version**: 0.1.0  
**Last Updated**: November 2025
