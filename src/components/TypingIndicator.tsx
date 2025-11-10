import React from 'react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex justify-start mb-4 animate-slide-up">
      <div className="bg-primary-soft px-4 py-3 rounded-3xl rounded-tl-sm flex items-center gap-1">
        <div className="w-2 h-2 bg-primary rounded-full typing-dot"></div>
        <div className="w-2 h-2 bg-primary rounded-full typing-dot"></div>
        <div className="w-2 h-2 bg-primary rounded-full typing-dot"></div>
      </div>
    </div>
  );
};
