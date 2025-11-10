import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SplashScreen } from './screens/SplashScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ChatScreen } from './screens/ChatScreen';
import { ScenariosScreen } from './screens/ScenariosScreen';
import { ScenarioDetailScreen } from './screens/ScenarioDetailScreen';
import { MeScreen } from './screens/MeScreen';
import { MoodJournalScreen } from './screens/MoodJournalScreen';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/chat" element={<ChatScreen />} />
          <Route path="/scenarios" element={<ScenariosScreen />} />
          <Route path="/scenarios/:scenarioId" element={<ScenarioDetailScreen />} />
          <Route path="/me" element={<MeScreen />} />
          <Route path="/mood-journal" element={<MoodJournalScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
