import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../components/Buttons';
import { Chip } from '../components/Chip';
import { Card } from '../components/Card';

export const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<string>('');
  const [goals, setGoals] = useState<string[]>([]);
  const [language, setLanguage] = useState<'English' | '繁中' | 'Mix'>('English');
  const [cantoneseLevel, setCantoneseLevel] = useState<number>(0);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const userTypes = [
    { id: 'student', label: 'Student', icon: '🎓' },
    { id: 'work', label: 'New to HK for work', icon: '💼' },
    { id: 'ethnic', label: 'Ethnic minority resident', icon: '🌏' },
    { id: 'other', label: 'Other', icon: '👋' },
  ];

  const goalOptions = [
    { id: 'survival', label: 'Daily Cantonese survival phrases' },
    { id: 'friends', label: 'Make local friends' },
    { id: 'work-school', label: 'Handle school/work conversations' },
    { id: 'confidence', label: 'Manage stress & confidence' },
  ];

  const toggleGoal = (goalId: string) => {
    setGoals((prev) =>
      prev.includes(goalId) ? prev.filter((g) => g !== goalId) : [...prev, goalId]
    );
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Save preferences and navigate to home
      localStorage.setItem('onboardingComplete', 'true');
      navigate('/home');
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return userType !== '';
      case 2:
        return goals.length > 0;
      case 3:
        return true;
      case 4:
        return agreedToTerms;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-bg-main flex flex-col">
      {/* Progress indicator */}
      <div className="bg-white px-6 py-4 shadow-sm">
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? 'bg-primary' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
        <p className="text-sm text-text-soft mt-2">Step {step} of 4</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8 overflow-y-auto pb-32">
        {/* Step 1: Who are you? */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-main mb-2">Who are you?</h2>
              <p className="text-text-soft">This helps us personalize your experience.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {userTypes.map((type) => (
                <Card
                  key={type.id}
                  onClick={() => setUserType(type.id)}
                  className={`text-center p-6 ${
                    userType === type.id ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <div className="text-4xl mb-2">{type.icon}</div>
                  <p className="text-sm font-medium">{type.label}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Main goals */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-main mb-2">What are your goals?</h2>
              <p className="text-text-soft">Select all that apply.</p>
            </div>
            <div className="space-y-3">
              {goalOptions.map((goal) => (
                <Chip
                  key={goal.id}
                  selected={goals.includes(goal.id)}
                  onClick={() => toggleGoal(goal.id)}
                >
                  {goal.label}
                </Chip>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Languages & level */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-main mb-2">
                Language preferences
              </h2>
              <p className="text-text-soft">Choose your interface language.</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-main mb-3">
                Interface language
              </label>
              <div className="flex gap-2">
                {(['English', '繁中', 'Mix'] as const).map((lang) => (
                  <Chip
                    key={lang}
                    selected={language === lang}
                    onClick={() => setLanguage(lang)}
                  >
                    {lang}
                  </Chip>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-main mb-3">
                Your Cantonese level
              </label>
              <input
                type="range"
                min="0"
                max="3"
                value={cantoneseLevel}
                onChange={(e) => setCantoneseLevel(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-text-soft mt-2">
                <span>None</span>
                <span>Beginner</span>
                <span>Intermediate</span>
                <span>Advanced</span>
              </div>
              <p className="text-sm text-text-soft mt-3">
                This only helps me support you better 💬
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Safety & privacy */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-main mb-2">
                Safety & Privacy
              </h2>
              <p className="text-text-soft">Important things to know.</p>
            </div>

            <Card padding="large">
              <div className="space-y-4 text-sm text-text-main leading-relaxed">
                <p>
                  <strong>I'm an AI buddy, not a doctor.</strong> I can help you practice
                  Cantonese and provide a supportive space, but I'm not a replacement for
                  professional mental health support.
                </p>
                <p>
                  <strong>You can erase your data anytime.</strong> Your conversations are
                  stored privately, and you have full control to delete them whenever you
                  want.
                </p>
                <p className="text-text-soft text-xs">
                  For urgent support, please reach out to professional services. You'll find
                  resources in the Me tab.
                </p>
              </div>
            </Card>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-1 w-5 h-5 text-primary rounded border-gray-300 focus:ring-2 focus:ring-primary"
              />
              <span className="text-sm text-text-main">
                I understand and agree to these terms
              </span>
            </label>
          </div>
        )}
      </div>

      {/* Bottom action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
        <PrimaryButton
          onClick={handleNext}
          disabled={!canProceed()}
          fullWidth
          ariaLabel={step === 4 ? 'Enter Canto Buddy' : 'Continue to next step'}
        >
          {step === 4 ? 'Enter Canto Buddy' : 'Continue'}
        </PrimaryButton>
      </div>
    </div>
  );
};
