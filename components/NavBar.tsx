import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface NavBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const NavBar: React.FC<NavBarProps> = ({ activeTab, setActiveTab }) => {
  const { t } = useLanguage();
  
  const tabs = [
    { id: 'feed', label: t('flow'), icon: '🌊' },
    { id: 'match', label: t('connect'), icon: '🔗' },
    { id: 'analyze', label: t('self'), icon: '🧬' },
    { id: 'profile', label: t('topology'), icon: '⚛️' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900/90 backdrop-blur-lg border-t border-gray-800 pb-safe pt-2 px-6 z-50">
      <div className="flex justify-between items-center max-w-md mx-auto pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              activeTab === tab.id ? 'text-brand-neon' : 'text-gray-500'
            }`}
          >
            <span className="text-2xl">{tab.icon}</span>
            <span className="text-[10px] uppercase tracking-wider font-bold">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};