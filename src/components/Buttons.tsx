import React from 'react';

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  fullWidth?: boolean;
  ariaLabel?: string;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  ariaLabel,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`
        bg-gradient-to-r from-primary to-teal-500 text-white font-semibold text-base px-8 py-4
        rounded-button shadow-lg
        hover:shadow-xl hover:from-teal-500 hover:to-primary
        active:scale-97 disabled:opacity-50 disabled:cursor-not-allowed
        transition-all duration-200
        flex items-center justify-center gap-2
        ${fullWidth ? 'w-full' : ''}
      `}
    >
      {children}
    </button>
  );
};

interface GhostButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
}

export const GhostButton: React.FC<GhostButtonProps> = ({
  children,
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className="
        text-primary font-medium text-base px-6 py-3
        hover:bg-primary-soft rounded-button
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-all duration-150
      "
    >
      {children}
    </button>
  );
};
