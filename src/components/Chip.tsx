import React from 'react';

interface ChipProps {
  children: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

export const Chip: React.FC<ChipProps> = ({
  children,
  selected = false,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-5 py-2.5 rounded-button text-sm font-medium
        transition-all duration-150
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        ${
          selected
            ? 'bg-primary text-white'
            : 'bg-white text-text-main border-2 border-gray-200 hover:border-primary'
        }
      `}
    >
      {children}
    </button>
  );
};
