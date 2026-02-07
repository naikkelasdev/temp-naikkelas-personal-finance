import React from 'react';
import { Tab } from '../types';

interface NavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { tab: Tab.Home, icon: 'dashboard', label: 'Home' },
    { tab: Tab.Budget, icon: 'pie_chart', label: 'Budget' },
    { tab: Tab.Add, icon: 'add', label: 'Add', isSpecial: true },
    { tab: Tab.Wallet, icon: 'account_balance_wallet', label: 'Wallet' },
    { tab: Tab.Profile, icon: 'person', label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-surface border-t border-gray-100 pb-safe pt-2 px-6 flex justify-between items-center z-50 rounded-t-2xl shadow-[0_-5px_20px_rgba(0,0,0,0.03)] pb-5">
      {navItems.map((item) => {
        if (item.isSpecial) {
          return (
            <div key={item.tab} className="relative -top-8">
               <button 
                onClick={() => onTabChange(Tab.Add)}
                className="bg-primary text-white w-14 h-14 rounded-full shadow-lg shadow-primary/40 flex items-center justify-center hover:bg-primary-dark transition-transform transform active:scale-95"
              >
                <span className="material-symbols-outlined text-3xl font-light">add</span>
              </button>
            </div>
          );
        }

        const isActive = activeTab === item.tab;
        return (
          <button
            key={item.tab}
            onClick={() => onTabChange(item.tab)}
            className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
              isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <span className={`material-symbols-outlined text-2xl ${isActive ? 'fill-current' : ''}`}>
              {item.icon}
            </span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};