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

  const scenarios = [
    {
      id: 'first-day',
      title: 'First day at uni',
      description: 'Practice introducing yourself in Cantonese.',
      difficulty: 'Beginner' as const,
      illustration: '🎓',
    },
    {
      id: 'order-food',
      title: 'Ordering food',
      description: 'Learn how to order at a cha chaan teng.',
      difficulty: 'Beginner' as const,
      illustration: '🍜',
    },
    {
      id: 'meet-roommate',
      title: 'Meet your roommate',
      description: 'Have your first conversation with a local.',
      difficulty: 'Intermediate' as const,
      illustration: '🏠',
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
        {/* Greeting */}
        <div>
          <h1 className="text-3xl font-bold text-text-main mb-2">
            Hi, {userName} 👋
          </h1>
          <p className="text-text-soft">
            How are you feeling about Hong Kong today?
          </p>
        </div>

        {/* Quick mood check */}
        <Card>
          <h2 className="text-sm font-medium text-text-soft mb-3">Quick mood check</h2>
          <MoodSelector selectedMood={selectedMood} onSelectMood={handleMoodSelect} />
        </Card>

        {/* Primary CTA - Talk to buddy */}
        <Card
          onClick={() => navigate('/chat')}
          className="bg-gradient-to-br from-primary to-teal-500 text-white"
          padding="large"
        >
          <div className="text-center space-y-3">
            <div className="text-5xl">💬</div>
            <h2 className="text-2xl font-bold">Talk to your buddy now</h2>
            <p className="text-white/90 text-sm">
              You're safe here. I'm here to practice with you.
            </p>
            <div className="pt-2">
              <div className="inline-block bg-white text-primary px-6 py-2 rounded-button font-semibold">
                Start Chat
              </div>
            </div>
          </div>
        </Card>

        {/* Scenarios */}
        <div>
          <h2 className="text-lg font-semibold text-text-main mb-4">Try a scenario</h2>
          <div className="overflow-x-auto -mx-6 px-6">
            <div className="flex gap-4 pb-2">
              {scenarios.map((scenario) => (
                <div key={scenario.id} className="flex-shrink-0 w-64">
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
