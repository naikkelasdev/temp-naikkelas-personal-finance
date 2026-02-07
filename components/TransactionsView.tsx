import React, { useState } from 'react';

interface TransactionsViewProps {
  initialFilter?: string;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({ initialFilter = 'All' }) => {
  const [activeFilter, setActiveFilter] = useState(initialFilter);

  return (
    <div className="pt-14 px-5 pb-32 animate-fade-in min-h-screen bg-background-light dark:bg-background-dark">
      <header className="flex justify-between items-center mb-6 mt-2">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Transactions</h1>
        <button className="relative p-2 rounded-full bg-white dark:bg-card-dark shadow-soft hover:scale-105 transition-transform">
          <span className="material-symbols-outlined text-gray-700 dark:text-gray-200">notifications</span>
          <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white dark:border-card-dark"></span>
        </button>
      </header>
      
      <div className="relative mb-6">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
        <input className="w-full bg-white dark:bg-card-dark border-none rounded-xl py-3.5 pl-12 pr-4 shadow-soft text-sm focus:ring-2 focus:ring-primary/50 placeholder-gray-400 dark:placeholder-gray-500 dark:text-white transition-all outline-none" placeholder="Search transactions..." type="text"/>
      </div>
      
      <div className="flex gap-3 overflow-x-auto hide-scrollbar mb-4 pb-2">
        <button className="flex-shrink-0 px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold shadow-md shadow-primary/20 whitespace-nowrap">
            Time: Monthly
        </button>
        <button className="flex-shrink-0 px-4 py-2 rounded-full bg-white dark:bg-card-dark text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-gray-700 text-xs font-semibold shadow-soft whitespace-nowrap">
            Category
        </button>
        <button 
            onClick={() => setActiveFilter(activeFilter === 'Expense' ? 'All' : 'Expense')}
            className={`flex-shrink-0 px-4 py-2 rounded-full border text-xs font-semibold shadow-soft whitespace-nowrap transition-colors ${activeFilter === 'Expense' ? 'bg-primary text-white border-primary' : 'bg-white dark:bg-card-dark text-gray-600 dark:text-gray-300 border-gray-100 dark:border-gray-700'}`}
        >
            Type {activeFilter === 'Expense' && '(Exp)'}
        </button>
        <button className="flex-shrink-0 px-4 py-2 rounded-full bg-white dark:bg-card-dark text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-gray-700 text-xs font-semibold shadow-soft whitespace-nowrap">
            Amount
        </button>
      </div>
      
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Showing 12 results</p>
        <div className="flex items-center gap-1 cursor-pointer group">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 group-hover:text-primary transition-colors">Sort by:</span>
          <span className="text-xs font-bold text-gray-800 dark:text-white group-hover:text-primary transition-colors">Date</span>
          <span className="material-symbols-outlined text-sm text-gray-800 dark:text-white group-hover:text-primary transition-colors">keyboard_arrow_down</span>
        </div>
      </div>
      
      <div className="space-y-6">
        {/* Today */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 pl-1">Today</h3>
          <div className="space-y-3">
            <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-soft flex items-center justify-between group active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-2xl text-green-600 dark:text-green-400">
                  <span className="material-symbols-outlined text-xl">music_note</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">Spotify Premium</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">10:23 AM</p>
                </div>
              </div>
              <span className="font-bold text-gray-900 dark:text-white text-base">-$12.99</span>
            </div>
            {activeFilter !== 'Expense' && (
                <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-soft flex items-center justify-between group active:scale-[0.98] transition-transform">
                <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 dark:bg-indigo-900/30 p-3 rounded-2xl text-indigo-600 dark:text-indigo-400">
                    <span className="material-symbols-outlined text-xl">work</span>
                    </div>
                    <div>
                    <p className="font-bold text-gray-900 dark:text-white text-sm">Freelance Payment</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">09:15 AM</p>
                    </div>
                </div>
                <span className="font-bold text-secondary text-base">+$1,250.00</span>
                </div>
            )}
          </div>
        </div>
        
        {/* Yesterday */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 pl-1">Yesterday</h3>
          <div className="space-y-3">
            <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-soft flex items-center justify-between group active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-2xl text-blue-600 dark:text-blue-400">
                  <span className="material-symbols-outlined text-xl">shopping_bag</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">Grocery Store</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">6:45 PM</p>
                </div>
              </div>
              <span className="font-bold text-gray-900 dark:text-white text-base">-$84.30</span>
            </div>
            <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-soft flex items-center justify-between group active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-2xl text-purple-600 dark:text-purple-400">
                  <span className="material-symbols-outlined text-xl">restaurant</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">Starbucks</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">2:15 PM</p>
                </div>
              </div>
              <span className="font-bold text-gray-900 dark:text-white text-base">-$5.50</span>
            </div>
          </div>
        </div>
        
        {/* Older */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 pl-1">Sep 24</h3>
          <div className="space-y-3">
            <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-soft flex items-center justify-between group active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-2xl text-orange-600 dark:text-orange-400">
                  <span className="material-symbols-outlined text-xl">local_taxi</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">Uber Ride</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">11:30 PM</p>
                </div>
              </div>
              <span className="font-bold text-gray-900 dark:text-white text-base">-$24.50</span>
            </div>
            <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-soft flex items-center justify-between group active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <div className="bg-teal-100 dark:bg-teal-900/30 p-3 rounded-2xl text-teal-600 dark:text-teal-400">
                  <span className="material-symbols-outlined text-xl">fitness_center</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">Gym Membership</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">08:00 AM</p>
                </div>
              </div>
              <span className="font-bold text-gray-900 dark:text-white text-base">-$45.00</span>
            </div>
            <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-soft flex items-center justify-between group active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <div className="bg-rose-100 dark:bg-rose-900/30 p-3 rounded-2xl text-rose-600 dark:text-rose-400">
                  <span className="material-symbols-outlined text-xl">movie</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">Netflix</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">08:00 AM</p>
                </div>
              </div>
              <span className="font-bold text-gray-900 dark:text-white text-base">-$15.99</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};