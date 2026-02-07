import React, { useState } from 'react';

interface SpendingLimitViewProps {
  onBack: () => void;
}

export const SpendingLimitView: React.FC<SpendingLimitViewProps> = ({ onBack }) => {
  const [limit, setLimit] = useState<number>(2500);
  const [notificationThreshold, setNotificationThreshold] = useState<number>(80);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-32 animate-fade-in pt-4 px-4">
      <header className="flex justify-between items-center mb-6 pt-2">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-gray-500">arrow_back</span>
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Spending Limit</h1>
            <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">Manage your monthly budget</p>
          </div>
        </div>
        <button className="p-2 rounded-full bg-white dark:bg-card-dark shadow-sm text-gray-500 dark:text-gray-400">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </header>

      <div className="space-y-5">
        {/* Gauge Card */}
        <div className="bg-card-light dark:bg-card-dark p-6 rounded-3xl shadow-soft flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent opacity-80"></div>
          <h2 className="text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark mb-4 uppercase tracking-wider">Current Monthly Limit</h2>
          <div className="relative w-56 h-56 flex items-center justify-center">
            {/* Simple SVG Gauge */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle className="text-gray-100 dark:text-gray-800" cx="50" cy="50" fill="none" r="42" stroke="currentColor" strokeWidth="8"></circle>
              {/* 74% Used approx 264 circumference, 0.74 * 264 = 195. offset = 264 - 195 = 69 roughly. 
                  Actually dasharray=264 is roughly 2*PI*42. 
              */}
              <circle 
                className="drop-shadow-sm transition-all duration-1000 ease-out" 
                cx="50" 
                cy="50" 
                fill="none" 
                r="42" 
                stroke="#8B5CF6" 
                strokeDasharray="264" 
                strokeDashoffset="80" 
                strokeLinecap="round" 
                strokeWidth="8"
              ></circle>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1">Spent</span>
              <span className="text-3xl font-bold text-gray-900 dark:text-white">$1,850</span>
              <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">of ${limit.toLocaleString()} limit</span>
              <div className="mt-2 px-2 py-1 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <span className="text-[10px] font-bold text-accent uppercase tracking-wide">74% Used</span>
              </div>
            </div>
          </div>
        </div>

        {/* Controls Card */}
        <div className="bg-card-light dark:bg-card-dark p-6 rounded-3xl shadow-soft space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-2">Set New Limit</label>
            <div className="relative rounded-2xl shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                <span className="text-gray-500 sm:text-lg font-semibold">$</span>
              </div>
              <input 
                type="number"
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
                className="block w-full rounded-2xl border-0 py-4 pl-10 pr-4 text-gray-900 ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-lg sm:leading-6 dark:bg-gray-800 dark:ring-gray-700 dark:text-white transition-all bg-gray-50 outline-none" 
                placeholder="0.00" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-3">Spending Categories</label>
            <div className="grid grid-cols-1 gap-3">
              {[
                { name: 'Shopping', icon: 'shopping_bag', color: 'bg-purple-100 dark:bg-purple-900/30 text-primary' },
                { name: 'Dining', icon: 'restaurant', color: 'bg-orange-100 dark:bg-orange-900/30 text-accent' },
                { name: 'Entertainment', icon: 'movie', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-500' }
              ].map((cat) => (
                <label key={cat.name} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${cat.color}`}>
                      <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
                    </div>
                    <span className="font-medium text-sm text-gray-900 dark:text-white">{cat.name}</span>
                  </div>
                  <input defaultChecked className="w-5 h-5 rounded text-primary border-gray-300 focus:ring-primary" type="checkbox"/>
                </label>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800 pt-4"></div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Notification Threshold</label>
              <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">{notificationThreshold}%</span>
            </div>
            <input 
              className="w-full accent-primary h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer" 
              type="range" 
              min="1" 
              max="100" 
              value={notificationThreshold}
              onChange={(e) => setNotificationThreshold(Number(e.target.value))}
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div>
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">Auto-reset every month</h3>
              <p className="text-[10px] text-text-secondary-light dark:text-text-secondary-dark">Reset limit on the 1st of next month</p>
            </div>
            <label className="inline-flex items-center cursor-pointer">
              <input className="sr-only peer" type="checkbox" defaultChecked />
              <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>

        <button onClick={onBack} className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 rounded-2xl shadow-lg shadow-primary/30 transition transform active:scale-95">
            Update Spending Limit
        </button>
      </div>
    </div>
  );
};