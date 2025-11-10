import React from 'react';

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  cantonese?: string;
  jyutping?: string;
  english: string;
  timestamp: Date;
}

interface ChatBubbleProps {
  message: ChatMessage;
  showTranslation: boolean;
  onHelpful?: () => void;
  onRepeat?: () => void;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  showTranslation,
  onHelpful,
  onRepeat,
}) => {
  const isBot = message.type === 'bot';

  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-[80%] ${isBot ? '' : 'items-end'}`}>
        <div
          className={`
            px-4 py-3 rounded-3xl
            ${
              isBot
                ? 'bg-primary-soft text-text-main rounded-tl-sm'
                : 'bg-gray-100 text-text-main rounded-tr-sm'
            }
          `}
        >
          {isBot && message.cantonese && (
            <div className="space-y-1">
              <p className="text-base font-medium">{message.cantonese}</p>
              {message.jyutping && (
                <p className="text-sm text-text-soft italic">{message.jyutping}</p>
              )}
              {showTranslation && (
                <p className="text-sm text-text-soft pt-1 border-t border-gray-200 mt-2">
                  {message.english}
                </p>
              )}
            </div>
          )}
          {!message.cantonese && <p className="text-base">{message.english}</p>}
        </div>

        {isBot && (onHelpful || onRepeat) && (
          <div className="flex gap-2 mt-2 ml-2">
            {onHelpful && (
              <button
                onClick={onHelpful}
                className="text-xs text-text-soft hover:text-primary flex items-center gap-1"
                aria-label="Mark as helpful"
              >
                👍 Helpful
              </button>
            )}
            {onRepeat && (
              <button
                onClick={onRepeat}
                className="text-xs text-text-soft hover:text-primary flex items-center gap-1"
                aria-label="Repeat message"
              >
                👂 Repeat
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
