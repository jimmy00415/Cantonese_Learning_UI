import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton, GhostButton } from '../components/Buttons';

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-soft via-purple-50 to-primary-soft flex flex-col items-center justify-center px-6">
      {/* Mascot/Logo */}
      <div className="mb-8">
        <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center text-6xl shadow-soft-card">
          💬
        </div>
        {/* HK Skyline silhouette */}
        <div className="mt-4 text-4xl opacity-30 text-center">🏙️</div>
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-main mb-2">
          Canto Buddy
        </h1>
        <h2 className="text-3xl font-semibold text-primary mb-6">
          心聲伙伴
        </h2>
        <p className="text-lg text-text-soft max-w-sm leading-relaxed">
          Practice Cantonese. Feel understood. Settle into Hong Kong with support.
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-4 w-full max-w-sm">
        <PrimaryButton
          onClick={() => navigate('/onboarding')}
          fullWidth
          ariaLabel="Get started with Canto Buddy"
        >
          Get Started
        </PrimaryButton>
        
        <div className="text-center">
          <GhostButton
            onClick={() => navigate('/home')}
            ariaLabel="Log in to existing account"
          >
            Already using Canto Buddy? Log in
          </GhostButton>
        </div>
      </div>
    </div>
  );
};
