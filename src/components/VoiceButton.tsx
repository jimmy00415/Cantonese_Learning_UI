import React from 'react';

interface VoiceButtonProps {
  isListening?: boolean;
  onPress: () => void;
  size?: 'small' | 'medium' | 'large';
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  isListening = false,
  onPress,
  size = 'medium',
}) => {
  const sizeClasses = {
    small: 'w-10 h-10 text-lg',
    medium: 'w-12 h-12 text-xl',
    large: 'w-16 h-16 text-2xl',
  };

  return (
    <div className="relative">
      {isListening && (
        <div className="absolute inset-0 bg-primary rounded-full pulse-ring opacity-30"></div>
      )}
      <button
        onClick={onPress}
        aria-label={isListening ? 'Listening...' : 'Voice input - Hold to speak'}
        className={`
          ${sizeClasses[size]}
          relative z-10
          bg-primary-soft text-primary rounded-full
          flex items-center justify-center
          hover:bg-primary hover:text-white
          transition-all duration-200
          shadow-md hover:shadow-lg
          ${isListening ? 'bg-primary text-white' : ''}
        `}
      >
        {isListening ? '⏸' : '🎤'}
      </button>
      {!isListening && (
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <span className="text-xs text-text-soft">Hold to speak</span>
          <span className="text-xs text-text-soft ml-1">說出來</span>
        </div>
      )}
    </div>
  );
};
