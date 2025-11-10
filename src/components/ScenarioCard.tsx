import React from 'react';
import { Card } from './Card';

interface ScenarioCardProps {
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  illustration?: string;
  onClick: () => void;
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({
  title,
  description,
  difficulty,
  illustration = '🎭',
  onClick,
}) => {
  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-700',
    Intermediate: 'bg-yellow-100 text-yellow-700',
    Advanced: 'bg-orange-100 text-orange-700',
  };

  return (
    <Card onClick={onClick} padding="large" className="text-left">
      <div className="text-5xl mb-4">{illustration}</div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-text-main">{title}</h3>
        <p className="text-sm text-text-soft">{description}</p>
        <span
          className={`
            inline-block px-3 py-1 rounded-full text-xs font-medium
            ${difficultyColors[difficulty]}
          `}
        >
          {difficulty}
        </span>
      </div>
    </Card>
  );
};
