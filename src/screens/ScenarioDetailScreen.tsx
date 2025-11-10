import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChatBubble, ChatMessage } from '../components/ChatBubble';

interface ScenarioStep {
  id: number;
  prompt: string;
  expectedPhrases: string[];
  supportMessage: string;
  botResponse: {
    cantonese: string;
    jyutping: string;
    english: string;
  };
}

export const ScenarioDetailScreen: React.FC = () => {
  const { scenarioId } = useParams<{ scenarioId: string }>();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [showTranslation, setShowTranslation] = useState(true);

  // Mock scenario data
  const scenarioData: { [key: string]: { title: string; steps: ScenarioStep[] } } = {
    'first-day': {
      title: 'First day at campus',
      steps: [
        {
          id: 1,
          prompt: "Let's start by introducing yourself. Try saying 'Hello, my name is...' in Cantonese.",
          expectedPhrases: ['你好', '我叫'],
          supportMessage: "Great start! You're doing well 💫",
          botResponse: {
            cantonese: '你好！很高興認識你。',
            jyutping: 'nei⁵ hou²! han² gou¹ hing³ jing⁶ sik¹ nei⁵.',
            english: 'Hello! Nice to meet you.',
          },
        },
        {
          id: 2,
          prompt: "Now try asking 'Where is the library?' in Cantonese.",
          expectedPhrases: ['圖書館', '喺邊'],
          supportMessage: "Excellent! You're getting the hang of it 🎉",
          botResponse: {
            cantonese: '圖書館喺嗰邊。',
            jyutping: 'tou⁴ syu¹ gun² hai² go² bin¹.',
            english: 'The library is over there.',
          },
        },
      ],
    },
  };

  const scenario = scenarioData[scenarioId || ''] || scenarioData['first-day'];
  const totalSteps = scenario.steps.length;
  const step = scenario.steps[currentStep];

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      english: inputText,
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputText('');

    // Simulate bot response with scenario step
    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        cantonese: step.botResponse.cantonese,
        jyutping: step.botResponse.jyutping,
        english: step.botResponse.english,
        timestamp: new Date(),
      };

      const supportMessage: ChatMessage = {
        id: (Date.now() + 2).toString(),
        type: 'bot',
        english: step.supportMessage,
        timestamp: new Date(),
      };

      setMessages([...newMessages, botMessage, supportMessage]);

      // Move to next step after a delay
      setTimeout(() => {
        if (currentStep < totalSteps - 1) {
          setCurrentStep(currentStep + 1);
          const nextPrompt: ChatMessage = {
            id: (Date.now() + 3).toString(),
            type: 'bot',
            english: scenario.steps[currentStep + 1].prompt,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, nextPrompt]);
        } else {
          // Scenario complete
          const completeMessage: ChatMessage = {
            id: (Date.now() + 3).toString(),
            type: 'bot',
            english:
              "🎊 Scenario complete! You did an amazing job. Ready to try another one?",
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, completeMessage]);
        }
      }, 1500);
    }, 1000);
  };

  const handleVoiceInput = () => {
    alert('Voice input feature coming soon!');
  };

  // Initialize first prompt
  React.useEffect(() => {
    if (messages.length === 0) {
      const initialMessage: ChatMessage = {
        id: '1',
        type: 'bot',
        english: `Welcome to "${scenario.title}"! ${step.prompt}`,
        timestamp: new Date(),
      };
      setMessages([initialMessage]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col h-screen bg-bg-main">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <button
          onClick={() => navigate('/scenarios')}
          className="text-primary text-sm mb-2 hover:underline"
        >
          ← Back to scenarios
        </button>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="inline-block px-3 py-1 bg-primary-soft text-primary rounded-full text-xs font-medium mb-2">
              Scenario: {scenario.title}
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
              />
            </div>
            <p className="text-xs text-text-soft mt-1">
              Step {currentStep + 1} of {totalSteps}
            </p>
          </div>
          <button
            onClick={() => setShowTranslation(!showTranslation)}
            className="ml-4 text-xs text-primary hover:bg-primary-soft px-3 py-1.5 rounded-full"
          >
            {showTranslation ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {messages.map((message) => (
          <ChatBubble
            key={message.id}
            message={message}
            showTranslation={showTranslation}
          />
        ))}
      </div>

      {/* Input composer */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex gap-2 items-end">
          <button
            onClick={handleVoiceInput}
            aria-label="Voice input"
            className="flex-shrink-0 w-12 h-12 bg-primary-soft text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-xl"
          >
            🎤
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Try saying it in Cantonese..."
            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-3xl focus:border-primary focus:outline-none"
          />
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            aria-label="Send message"
            className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-xl"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
};
