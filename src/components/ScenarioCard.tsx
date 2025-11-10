import React from 'react';
import { Card } from './Card';

interface ScenarioCardProps {
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  illustration?: string;
  onClick: () => void;
  progress?: number; // 0-100
  isCompleted?: boolean;
}

export const ScenarioCard: React.FC<ScenarioCardProps> = ({
  title,
  description,
  difficulty,
  illustration = '🎭',
  onClick,
  progress = 0,
  isCompleted = false,
}) => {
  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-700',
    Intermediate: 'bg-yellow-100 text-yellow-700',
    Advanced: 'bg-orange-100 text-orange-700',
  };

  return (
    <Card onClick={onClick} padding="large" className="text-left relative group">
      {/* Completion badge */}
      {isCompleted && (
        <div className="absolute top-4 right-4 bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm shadow-md">
          ✓
        </div>
      )}
      
      <div className="text-5xl mb-4">{illustration}</div>
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-text-main flex-1">{title}</h3>
          <span className="text-xl text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">→</span>
        </div>
        
        <p className="text-sm text-text-soft">{description}</p>
        
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`
              inline-block px-3 py-1 rounded-full text-xs font-medium
              ${difficultyColors[difficulty]}
            `}
          >
            Lv.{difficulty === 'Beginner' ? '1' : difficulty === 'Intermediate' ? '2' : '3'}
          </span>
          
          {progress > 0 && !isCompleted && (
            <span className="text-xs text-text-soft">
              {progress}% complete
            </span>
          )}
        </div>
        
        {/* Progress bar */}
        {progress > 0 && !isCompleted && (
          <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
        
        {/* Tap affordance */}
        <p className="text-xs text-primary font-medium pt-1 opacity-70 group-hover:opacity-100 transition-opacity">
          Tap to practice →
        </p>
      </div>
    </Card>
  );
};
