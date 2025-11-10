import React, { useState } from 'react';
import { Card } from '../components/Card';
import { BottomNav } from '../components/BottomNav';

export const MeScreen: React.FC = () => {
  const [language, setLanguage] = useState<'English' | '繁中' | 'Mix'>('English');
  const [cantoneseLevel, setCantoneseLevel] = useState<number>(1);
  const [dataUsageConsent, setDataUsageConsent] = useState(false);

  const handleClearConversations = () => {
    if (window.confirm('Are you sure you want to delete all your conversations? This cannot be undone.')) {
      // Clear conversations logic
      alert('Conversations cleared');
    }
  };

  return (
    <div className="min-h-screen bg-bg-main pb-20">
      <div className="px-6 py-8 space-y-6 max-w-lg mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-text-main mb-2">Me</h1>
          <p className="text-text-soft">Your preferences and settings</p>
        </div>

        {/* Language Preference */}
        <Card padding="large">
          <h2 className="text-lg font-semibold text-text-main mb-4">Language Preference</h2>
          <div className="space-y-3">
            <label className="block text-sm text-text-soft">Interface language</label>
            <div className="flex gap-2">
              {(['English', '繁中', 'Mix'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`
                    px-5 py-2.5 rounded-button text-sm font-medium
                    transition-all duration-150
                    ${
                      language === lang
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-text-main hover:bg-gray-200'
                    }
                  `}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Level of Cantonese Hints */}
        <Card padding="large">
          <h2 className="text-lg font-semibold text-text-main mb-4">
            Level of Cantonese hints
          </h2>
          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max="3"
              value={cantoneseLevel}
              onChange={(e) => setCantoneseLevel(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-text-soft">
              <span>Always show</span>
              <span>Beginner</span>
              <span>Some</span>
              <span>Minimal</span>
            </div>
          </div>
        </Card>

        {/* Privacy Center */}
        <Card padding="large">
          <h2 className="text-lg font-semibold text-text-main mb-4">Privacy Center</h2>
          <div className="space-y-4">
            <button
              onClick={handleClearConversations}
              className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-2xl transition-colors"
            >
              <p className="font-medium text-text-main">Clear all conversations</p>
              <p className="text-sm text-text-soft">Delete your chat history permanently</p>
            </button>

            <label className="flex items-start gap-3 cursor-pointer px-4 py-3 bg-gray-50 rounded-2xl">
              <input
                type="checkbox"
                checked={dataUsageConsent}
                onChange={(e) => setDataUsageConsent(e.target.checked)}
                className="mt-1 w-5 h-5 text-primary rounded border-gray-300 focus:ring-2 focus:ring-primary"
              />
              <div className="flex-1">
                <p className="font-medium text-text-main text-sm">
                  Allow data use for improvement
                </p>
                <p className="text-xs text-text-soft">
                  Help us improve Canto Buddy by analyzing anonymized usage patterns
                </p>
              </div>
            </label>
          </div>
        </Card>

        {/* Safety */}
        <Card padding="large">
          <h2 className="text-lg font-semibold text-text-main mb-4">Safety & Support</h2>
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold text-text-main mb-2">What I can do:</h3>
              <ul className="space-y-1 text-text-soft ml-4 list-disc">
                <li>Help you practice Cantonese in a safe, supportive environment</li>
                <li>Provide conversational practice and language tips</li>
                <li>Offer encouragement as you settle into Hong Kong</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-text-main mb-2">What I cannot do:</h3>
              <ul className="space-y-1 text-text-soft ml-4 list-disc">
                <li>Replace professional mental health support</li>
                <li>Provide medical or legal advice</li>
                <li>Handle emergency situations</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="font-semibold text-text-main mb-2">Emergency Resources (HK)</h3>
              <div className="space-y-2">
                <div>
                  <p className="font-medium">Samaritans HK: <span className="text-primary">2389 2222</span></p>
                  <p className="text-xs text-text-soft">24-hour multilingual hotline</p>
                </div>
                <div>
                  <p className="font-medium">Caritas: <span className="text-primary">18288</span></p>
                  <p className="text-xs text-text-soft">24-hour crisis support</p>
                </div>
                <div>
                  <p className="font-medium">Mind HK: <span className="text-primary">2972 2626</span></p>
                  <p className="text-xs text-text-soft">Mental health support</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* About */}
        <Card padding="large">
          <h2 className="text-lg font-semibold text-text-main mb-4">About Canto Buddy</h2>
          <div className="space-y-3 text-sm text-text-main leading-relaxed">
            <p>
              <strong>Canto Buddy · 心聲伙伴</strong> was created to help newcomers to Hong
              Kong practice Cantonese in a safe, supportive environment.
            </p>
            <p>
              We understand that moving to a new place can be challenging, both linguistically
              and emotionally. Our goal is to provide a non-judgmental space where you can
              build confidence at your own pace.
            </p>
            <p className="text-text-soft text-xs">Version 0.1.0</p>
          </div>
        </Card>

        {/* Mood Journal Link */}
        <button
          onClick={() => (window.location.href = '/mood-journal')}
          className="w-full"
        >
          <Card padding="large" className="bg-gradient-to-br from-purple-50 to-primary-soft hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="text-4xl">📝</div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-text-main mb-1">Mood Journal</h3>
                <p className="text-sm text-text-soft">
                  Track how you're feeling over time
                </p>
              </div>
              <div className="text-2xl text-text-soft">→</div>
            </div>
          </Card>
        </button>
      </div>

      <BottomNav />
    </div>
  );
};
