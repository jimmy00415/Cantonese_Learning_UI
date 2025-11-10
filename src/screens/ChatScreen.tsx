import React, { useState, useRef, useEffect } from 'react';
import { ChatBubble, ChatMessage } from '../components/ChatBubble';
import { BottomNav } from '../components/BottomNav';
import { SuggestionChips } from '../components/SuggestionChips';
import { TypingIndicator } from '../components/TypingIndicator';
import { VoiceButton } from '../components/VoiceButton';

export const ChatScreen: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      cantonese: '你好！我係你嘅粵語伙伴。',
      jyutping: 'nei⁵ hou²! ngo⁵ hai⁶ nei⁵ ge³ jyut⁶ jyu⁵ fo² baan⁶.',
      english: "Hello! I'm your Cantonese buddy.",
      timestamp: new Date(),
    },
    {
      id: '2',
      type: 'bot',
      cantonese: '今日想練習咩呢？',
      jyutping: 'gam¹ jat⁶ soeng² lin⁶ zaap⁶ me¹ ne¹?',
      english: 'What would you like to practice today?',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [showTranslation, setShowTranslation] = useState(true);
  const [showSafetySheet, setShowSafetySheet] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Agentic suggestions based on context
  const contextualSuggestions = [
    "How do I order milk tea?",
    "Practice restaurant phrases",
    "Tell me about today's phrase"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    'How do I say this?',
    'I feel stressed',
    'Practice this phrase',
    'Switch to English',
  ];

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      english: inputText,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputText('');
    setShowSuggestions(false);
    setIsTyping(true);

    // Simulate bot response with typing indicator
    setTimeout(() => {
      setIsTyping(false);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        cantonese: '好嘅！我哋一齊練習。',
        jyutping: 'hou² ge³! ngo⁵ dei⁶ jat¹ cai⁴ lin⁶ zaap⁶.',
        english: "Great! Let's practice together.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      
      // Show contextual suggestions after 2-3 messages
      if (messages.length >= 4) {
        setTimeout(() => setShowSuggestions(true), 500);
      }
    }, 1500);
  };

  const handleQuickReply = (reply: string) => {
    setInputText(reply);
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Start listening
      setTimeout(() => {
        setIsListening(false);
        setInputText("I want to practice ordering food");
      }, 2000);
    }
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion);
    setShowSuggestions(false);
  };

  return (
    <div className="flex flex-col h-screen bg-bg-main pb-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-xl">
            💬
          </div>
          <div className="flex-1">
            <h1 className="font-semibold text-text-main">Canto Buddy</h1>
            <p className="text-xs text-text-soft">Not a therapist · Here to help</p>
          </div>
          <button
            onClick={() => setShowTranslation(!showTranslation)}
            className="text-xs text-primary hover:bg-primary-soft px-3 py-1.5 rounded-full"
          >
            {showTranslation ? 'Hide' : 'Show'} translation
          </button>
        </div>
      </div>

      {/* Safety banner */}
      <div className="bg-accent-soft px-6 py-2 border-b border-orange-200">
        <button
          onClick={() => setShowSafetySheet(true)}
          className="text-sm text-text-main hover:text-primary"
        >
          Need urgent help? Click here for resources
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {messages.map((message) => (
          <ChatBubble
            key={message.id}
            message={message}
            showTranslation={showTranslation}
            onHelpful={() => console.log('Marked as helpful')}
            onRepeat={() => {
              // Stub for TTS
              alert('Playing audio...');
            }}
          />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick replies */}
      <div className="px-6 py-3 bg-white border-t border-gray-200">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {quickReplies.map((reply) => (
            <button
              key={reply}
              onClick={() => handleQuickReply(reply)}
              className="flex-shrink-0 px-4 py-2 bg-primary-soft text-primary text-sm rounded-button hover:bg-primary hover:text-white transition-colors"
            >
              {reply}
            </button>
          ))}
        </div>
      </div>

      {/* Input composer with agentic suggestions */}
      <div className="bg-white border-t border-gray-200">
        {/* Agentic Suggestions */}
        {showSuggestions && messages.length >= 2 && (
          <div className="px-6 pt-3">
            <SuggestionChips
              suggestions={contextualSuggestions}
              onSelect={handleSuggestionClick}
            />
          </div>
        )}
        
        <div className="px-6 py-4">
          <div className="flex gap-2 items-end">
            <VoiceButton
              isListening={isListening}
              onPress={handleVoiceInput}
              size="medium"
            />
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message... 打字"
              className="flex-1 px-5 py-3 border-2 border-gray-200 rounded-3xl focus:border-primary focus:outline-none shadow-sm hover:shadow-md transition-shadow"
            />
            <button
              onClick={handleSend}
              disabled={!inputText.trim()}
              aria-label="Send message"
              className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-primary to-teal-500 text-white rounded-full flex items-center justify-center hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all text-xl shadow-md"
            >
              ➤
            </button>
          </div>
        </div>
      </div>

      {/* Safety resources modal */}
      {showSafetySheet && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-text-main">Need Help?</h2>
              <button
                onClick={() => setShowSafetySheet(false)}
                className="text-3xl text-text-soft hover:text-text-main"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <div className="space-y-4 text-sm">
              <p className="text-text-main">
                If you're experiencing a mental health crisis, please reach out to
                professional services immediately:
              </p>
              <div className="space-y-3">
                <div className="p-4 bg-primary-soft rounded-2xl">
                  <p className="font-semibold text-text-main mb-1">
                    Samaritans Hong Kong 撒瑪利亞防止自殺會
                  </p>
                  <p className="text-primary font-bold">2389 2222</p>
                  <p className="text-text-soft text-xs">24-hour multilingual hotline</p>
                </div>
                <div className="p-4 bg-primary-soft rounded-2xl">
                  <p className="font-semibold text-text-main mb-1">
                    Caritas Family Crisis Support Centre
                  </p>
                  <p className="text-primary font-bold">18288</p>
                  <p className="text-text-soft text-xs">24-hour crisis hotline</p>
                </div>
                <div className="p-4 bg-primary-soft rounded-2xl">
                  <p className="font-semibold text-text-main mb-1">
                    Mind HK 明愛向晴軒
                  </p>
                  <p className="text-primary font-bold">2972 2626</p>
                  <p className="text-text-soft text-xs">Mental health support</p>
                </div>
              </div>
              <p className="text-text-soft text-xs pt-2">
                Remember: I'm an AI buddy designed to help with language practice and
                provide a supportive space, but I'm not a replacement for professional
                mental health care.
              </p>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
