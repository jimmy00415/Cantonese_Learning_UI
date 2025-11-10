import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'home', label: 'Home', labelZh: '首頁', icon: '🏠', path: '/home' },
    { id: 'chat', label: 'Chat', labelZh: '對話', icon: '💬', path: '/chat' },
    { id: 'scenarios', label: 'Scenarios', labelZh: '情境', icon: '🎭', path: '/scenarios' },
    { id: 'me', label: 'Me', labelZh: '我', icon: '👤', path: '/me' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              aria-label={`${item.label} tab`}
              className={`
                flex flex-col items-center justify-center flex-1 h-full
                transition-colors duration-150
                ${isActive ? 'text-primary' : 'text-text-soft hover:text-primary'}
              `}
            >
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
