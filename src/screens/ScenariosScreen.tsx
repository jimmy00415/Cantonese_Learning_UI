import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ScenarioCard } from '../components/ScenarioCard';
import { BottomNav } from '../components/BottomNav';

export const ScenariosScreen: React.FC = () => {
  const navigate = useNavigate();

  const scenarios = [
    {
      id: 'first-day',
      title: 'First day at campus',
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
    {
      id: 'ask-directions',
      title: 'Asking for directions',
      description: 'Navigate the city with confidence.',
      difficulty: 'Beginner' as const,
      illustration: '🗺️',
    },
    {
      id: 'shopping',
      title: 'Shopping at a market',
      description: 'Bargain and buy at a local wet market.',
      difficulty: 'Intermediate' as const,
      illustration: '🛒',
    },
    {
      id: 'doctor-visit',
      title: 'Visiting a doctor',
      description: 'Describe symptoms and understand advice.',
      difficulty: 'Advanced' as const,
      illustration: '👨‍⚕️',
    },
  ];

  return (
    <div className="min-h-screen bg-bg-main pb-20">
      <div className="px-6 py-8 max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-text-main mb-2">
            Practice real-life moments
          </h1>
          <p className="text-text-soft">
            Role-play common situations to build confidence.
          </p>
        </div>

        {/* Scenario grid */}
        <div className="grid grid-cols-1 gap-4">
          {scenarios.map((scenario) => (
            <ScenarioCard
              key={scenario.id}
              {...scenario}
              onClick={() => navigate(`/scenarios/${scenario.id}`)}
            />
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
