import React, { useState } from 'react';
import { BarChart, Bar, ResponsiveContainer, PieChart, Pie } from 'recharts';
import { REVENUE_DATA, DAILY_EXPENSE_DATA } from '../constants';
import { RevenueReportView } from './RevenueReportView';
import { SpendingLimitView } from './SpendingLimitView';

type BudgetSubView = 'overview' | 'revenue' | 'spending';

interface BudgetViewProps {
  onNavigateToWallet: () => void;
  onNavigateToTransactions: (filter: string) => void;
}

export const BudgetView: React.FC<BudgetViewProps> = ({ onNavigateToWallet, onNavigateToTransactions }) => {
  const [currentView, setCurrentView] = useState<BudgetSubView>('overview');

  if (currentView === 'revenue') {
    return <RevenueReportView onBack={() => setCurrentView('overview')} />;
  }

  if (currentView === 'spending') {
    return <SpendingLimitView onBack={() => setCurrentView('overview')} />;
  }

  return (
    <div className="pt-6 px-4 pb-32 bg-gray-50 dark:bg-black min-h-screen animate-fade-in">
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Overview</h1>
          <p className="text-sm text-gray-500">Track your wealth efficiently</p>
        </div>
        <button className="p-2 rounded-full bg-white dark:bg-card-dark shadow-sm text-gray-500 dark:text-gray-400">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <div className="space-y-4">
        {/* Revenue Chart */}
        <div className="bg-white dark:bg-card-dark p-5 rounded-3xl shadow-soft">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="font-bold text-lg text-gray-900 dark:text-white">Revenue</h2>
              <p className="text-xs text-gray-500 mb-1">Sales from 1-12 Apr, 2024</p>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">$1,278.45</span>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-md flex items-center">
                  <span className="material-symbols-outlined text-[14px] mr-0.5">arrow_upward</span> 2.1%
                </span>
              </div>
            </div>
            <button 
                onClick={() => setCurrentView('revenue')}
                className="text-xs font-semibold border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
                View Report
            </button>
          </div>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_DATA} barGap={8}>
                <Bar dataKey="value" fill="#10B981" radius={[4, 4, 4, 4]} barSize={8} />
                <Bar dataKey="value2" fill="#8B5CF6" radius={[4, 4, 4, 4]} barSize={8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center space-x-6 mt-2">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
              <span className="text-xs text-gray-500 font-medium">Income</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]"></span>
              <span className="text-xs text-gray-500 font-medium">Expense</span>
            </div>
          </div>
        </div>

        {/* Saving Goal (Gauge) */}
        <div className="bg-white dark:bg-card-dark p-5 rounded-3xl shadow-soft">
            <div className="flex justify-between items-start mb-2">
            <div>
                <h2 className="font-bold text-lg text-gray-900 dark:text-white">Saving Goal</h2>
                <p className="text-xs text-gray-500">Data from 1-12 Apr, 2024</p>
            </div>
            <button 
                onClick={onNavigateToWallet} // Navigates to Wallet Tab
                className="text-xs font-semibold border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
                View Report
            </button>
            </div>
            <div className="relative h-48 flex items-center justify-center -mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={[{ value: 100 }]}
                            dataKey="value"
                            cx="50%"
                            cy="70%"
                            innerRadius={80}
                            outerRadius={95}
                            startAngle={180}
                            endAngle={0}
                            fill="#E5E7EB"
                            stroke="none"
                        />
                        <Pie
                            data={[{ value: 87 }]}
                            dataKey="value"
                            cx="50%"
                            cy="70%"
                            innerRadius={80}
                            outerRadius={95}
                            startAngle={180}
                            endAngle={24} 
                            fill="#10B981"
                            stroke="none"
                            cornerRadius={10}
                        />
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute top-[60%] left-1/2 -translate-x-1/2 text-center">
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white">$1,052.98</h3>
                    <p className="text-xs text-gray-400 font-medium mt-1">of $1,200</p>
                </div>
            </div>
        </div>

        {/* Spending Limit */}
        <div className="bg-white dark:bg-card-dark p-5 rounded-3xl shadow-soft">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="font-bold text-lg text-gray-900 dark:text-white">Spending Limit</h2>
              <p className="text-xs text-gray-500">Data from 1-12 Apr, 2024</p>
            </div>
            <button 
                onClick={() => setCurrentView('spending')}
                className="text-xs font-semibold border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
                View Report
            </button>
          </div>
          <div className="mb-4">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">$252.98</span>
            <span className="text-sm text-gray-400 ml-1">of $1,200</span>
          </div>
          <div className="flex space-x-1.5 h-3 w-full">
            {[...Array(5)].map((_, i) => <div key={`fill-${i}`} className="flex-1 bg-orange-500 rounded-full"></div>)}
            {[...Array(2)].map((_, i) => <div key={`empty-${i}`} className="flex-1 bg-orange-100 dark:bg-orange-900/30 rounded-full"></div>)}
          </div>
        </div>

        {/* Daily Expense (Stacked) */}
        <div className="bg-white dark:bg-card-dark p-5 rounded-3xl shadow-soft">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="font-bold text-lg text-gray-900 dark:text-white">Daily Expense</h2>
              <p className="text-xs text-gray-500">Data from 1-12 Apr, 2024</p>
            </div>
            <button 
                onClick={() => onNavigateToTransactions('Expense')}
                className="text-xs font-semibold border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
                View Report
            </button>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DAILY_EXPENSE_DATA} barSize={12} stackOffset="sign">
                <Bar dataKey="transport" stackId="a" fill="#F59E0B" radius={[0, 0, 0, 0]} />
                <Bar dataKey="shopping" stackId="a" fill="#EF4444" radius={[0, 0, 0, 0]} />
                <Bar dataKey="grocery" stackId="a" fill="#8B5CF6" radius={[0, 0, 0, 0]} />
                <Bar dataKey="food" stackId="a" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {[
              { color: '#10B981', label: 'Food & Drink' },
              { color: '#8B5CF6', label: 'Grocery' },
              { color: '#EF4444', label: 'Shopping' },
              { color: '#F59E0B', label: 'Transport' }
            ].map(item => (
                <div key={item.label} className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                    <span className="text-[10px] text-gray-500 font-medium">{item.label}</span>
                </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};