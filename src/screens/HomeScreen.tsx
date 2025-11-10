import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { MoodSelector } from '../components/MoodSelector';
import { BottomNav } from '../components/BottomNav';
import { ScenarioCard } from '../components/ScenarioCard';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<number>();
  const userName = 'Alex'; // This would come from user state/context
  
  // Dynamic greeting based on time and context
  const getContextualGreeting = () => {
    const hour = new Date().getHours();
    const greetings = {
      morning: ["Ready for a quick Cantonese win?", "讓我們開始今天的練習"],
      afternoon: ["How's your day going?", "今日過得點樣？"],
      evening: ["Let's practice before you wind down", "一齊練習粵語"],
    };
    
    if (hour < 12) return greetings.morning;
    if (hour < 18) return greetings.afternoon;
    return greetings.evening;
  };
  
  const [greeting, greetingZh] = getContextualGreeting();

  const scenarios = [
    {
      id: 'first-day',
      title: 'First day at uni',
      description: 'Practice introducing yourself in Cantonese.',
      difficulty: 'Beginner' as const,
      illustration: '🎓',
      progress: 65,
    },
    {
      id: 'order-food',
      title: 'Ordering food',
      description: 'Learn how to order at a cha chaan teng.',
      difficulty: 'Beginner' as const,
      illustration: '🍜',
      progress: 30,
    },
    {
      id: 'meet-roommate',
      title: 'Meet your roommate',
      description: 'Have your first conversation with a local.',
      difficulty: 'Intermediate' as const,
      illustration: '🏠',
      progress: 0,
    },
  ];

  const todayPhrase = {
    cantonese: '早晨！',
    jyutping: 'zou² san⁴',
    english: 'Good morning!',
  };

  const handleMoodSelect = (mood: number) => {
    setSelectedMood(mood);
    // Log mood or show confirmation
  };

  return (
    <div className="min-h-screen bg-bg-main pb-20">
      <div className="px-6 py-8 space-y-6 max-w-lg mx-auto">
        {/* Dynamic Greeting */}
        <div className="animate-slide-up">
          <h1 className="text-3xl font-bold text-text-main mb-2">
            Hi, {userName} 👋
          </h1>
          <p className="text-lg text-primary font-medium mb-1">
            {greeting}
          </p>
          <p className="text-base text-text-soft">
            {greetingZh}
          </p>
        </div>

        {/* Quick mood check */}
        <Card>
          <h2 className="text-sm font-medium text-text-soft mb-3">Quick mood check</h2>
          <MoodSelector selectedMood={selectedMood} onSelectMood={handleMoodSelect} />
        </Card>

        {/* Primary CTA - Talk to buddy with affordances */}
        <Card
          onClick={() => navigate('/chat')}
          className="bg-gradient-to-br from-primary to-teal-500 text-white shadow-xl hover:shadow-2xl"
          padding="large"
        >
          <div className="text-center space-y-3">
            <div className="text-5xl animate-pulse">💬</div>
            <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
              <span>Talk to your buddy now</span>
              <span className="text-lg">開始對話</span>
            </h2>
            <p className="text-white/90 text-sm">
              You're safe here. I'm here to practice with you.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <div className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-button font-semibold shadow-lg">
                <span>Start Chat</span>
                <span className="text-xl">→</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Scenarios with progress tracking */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-text-main">
              Try a scenario 📚
            </h2>
            <button
              onClick={() => navigate('/scenarios')}
              className="text-primary font-medium text-sm hover:underline flex items-center gap-1"
            >
              <span>See all</span>
              <span className="text-lg">→</span>
            </button>
          </div>
          <div className="overflow-x-auto -mx-6 px-6">
            <div className="flex gap-4 pb-2 snap-x">
              {scenarios.map((scenario) => (
                <div key={scenario.id} className="flex-shrink-0 w-64 snap-start">
                  <ScenarioCard
                    {...scenario}
                    onClick={() => navigate(`/scenarios/${scenario.id}`)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's phrase */}
        <Card padding="large" className="bg-accent-soft">
          <div className="flex items-start gap-4">
            <div className="text-4xl">📚</div>
            <div className="flex-1">
              <h3 className="text-sm font-medium text-text-soft mb-2">
                Today's Cantonese phrase
              </h3>
              <p className="text-2xl font-bold text-text-main mb-1">
                {todayPhrase.cantonese}
              </p>
              <p className="text-sm text-text-soft italic mb-1">
                {todayPhrase.jyutping}
              </p>
              <p className="text-base text-text-main">{todayPhrase.english}</p>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};
