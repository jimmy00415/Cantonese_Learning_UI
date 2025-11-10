import React from 'react';

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  padding?: 'default' | 'large' | 'none';
}

export const Card: React.FC<CardProps> = ({
  children,
  onClick,
  className = '',
  padding = 'default',
}) => {
  const paddingClass = padding === 'large' ? 'p-6' : padding === 'none' ? 'p-0' : 'p-5';

  const baseClasses = `
    bg-white rounded-card shadow-soft-card
    ${paddingClass}
    ${onClick ? 'cursor-pointer hover:shadow-lg active:scale-98 transition-all duration-150' : ''}
    ${className}
  `;

  if (onClick) {
    return (
      <button onClick={onClick} className={baseClasses}>
        {children}
      </button>
    );
  }

  return <div className={baseClasses}>{children}</div>;
};
