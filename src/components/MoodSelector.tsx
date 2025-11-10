import React from 'react';

interface MoodSelectorProps {
  selectedMood?: number;
  onSelectMood: (mood: number) => void;
}

const moods = [
  { emoji: '😔', label: 'Very sad', value: 1 },
  { emoji: '😕', label: 'A bit down', value: 2 },
  { emoji: '😐', label: 'Okay', value: 3 },
  { emoji: '🙂', label: 'Good', value: 4 },
  { emoji: '😊', label: 'Great', value: 5 },
];

export const MoodSelector: React.FC<MoodSelectorProps> = ({
  selectedMood,
  onSelectMood,
}) => {
  return (
    <div className="flex justify-between gap-3">
      {moods.map((mood) => (
        <button
          key={mood.value}
          onClick={() => onSelectMood(mood.value)}
          aria-label={mood.label}
          className={`
            flex-1 aspect-square rounded-2xl text-4xl
            bg-white border-2 transition-all duration-150
            hover:scale-105 active:scale-95
            ${
              selectedMood === mood.value
                ? 'border-primary bg-primary-soft shadow-lg'
                : 'border-gray-200 hover:border-primary'
            }
          `}
        >
          {mood.emoji}
        </button>
      ))}
    </div>
  );
};
