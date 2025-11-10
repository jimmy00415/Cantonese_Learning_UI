import React from 'react';

interface SuggestionChipsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
}

export const SuggestionChips: React.FC<SuggestionChipsProps> = ({ suggestions, onSelect }) => {
  if (suggestions.length === 0) return null;

  return (
    <div className="px-6 py-3 bg-white border-t border-gray-100">
      <p className="text-xs text-text-soft mb-2 flex items-center gap-1">
        <span>💡</span>
        <span>Buddy suggests</span>
      </p>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSelect(suggestion)}
            className="
              flex-shrink-0 px-4 py-2.5 
              bg-gradient-to-r from-primary-soft to-blue-50
              text-primary text-sm font-medium rounded-button
              hover:from-primary hover:to-teal-500 hover:text-white
              transition-all duration-200
              shadow-sm hover:shadow-md
              flex items-center gap-2
            "
          >
            <span>{suggestion}</span>
            <span className="text-xs opacity-70">→</span>
          </button>
        ))}
      </div>
    </div>
  );
};
