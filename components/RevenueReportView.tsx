import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DETAILED_REVENUE_DATA = [
  { day: '1', income: 120, expense: 80 },
  { day: '5', income: 150, expense: 100 },
  { day: '10', income: 180, expense: 90 },
  { day: '15', income: 140, expense: 110 },
  { day: '20', income: 200, expense: 95 },
  { day: '25', income: 170, expense: 120 },
  { day: '30', income: 210, expense: 100 },
];

interface RevenueReportViewProps {
  onBack: () => void;
}

export const RevenueReportView: React.FC<RevenueReportViewProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-32 animate-fade-in pt-4 px-4">
      <header className="flex items-center mb-6 pt-2 space-x-4">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Revenue Report</h1>
          <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">Last 30 Days</p>
        </div>
        <button className="p-2 rounded-full bg-white dark:bg-card-dark shadow-sm text-gray-500 dark:text-gray-400">
          <span className="material-symbols-outlined">calendar_month</span>
        </button>
      </header>

      <div className="space-y-4">
        {/* Chart Card */}
        <div className="bg-card-light dark:bg-card-dark p-5 rounded-2xl shadow-soft">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-lg text-gray-900 dark:text-white">Income vs Expense</h2>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium text-green-500 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-lg flex items-center">
                <span className="material-symbols-outlined text-[14px] mr-0.5">trending_up</span> 12.5%
              </span>
            </div>
          </div>
          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DETAILED_REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" opacity={0.5} />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9CA3AF', fontSize: 10 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9CA3AF', fontSize: 10 }}
                  tickFormatter={(value) => `$${value}`} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorIncome)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="expense" 
                  stroke="#8B5CF6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorExpense)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#10B981]"></span>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Income</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#8B5CF6]"></span>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Expense</span>
            </div>
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="bg-card-light dark:bg-card-dark p-5 rounded-2xl shadow-soft">
          <div className="flex justify-between items-start mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
            <div>
              <p className="text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider mb-1">Total Income</p>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">$4,250</h2>
            </div>
            <button className="text-primary hover:text-purple-700 transition-colors">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
          <div className="space-y-5">
            <h3 className="text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark">Breakdown</h3>
            
            {/* Salary */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-lg">work</span>
                  </div>
                  <span className="font-medium text-sm text-gray-900 dark:text-white">Salary</span>
                </div>
                <span className="font-bold text-sm text-gray-900 dark:text-white">$3,200</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75.3%' }}></div>
              </div>
            </div>

            {/* Freelance */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-lg">laptop_mac</span>
                  </div>
                  <span className="font-medium text-sm text-gray-900 dark:text-white">Freelance</span>
                </div>
                <span className="font-bold text-sm text-gray-900 dark:text-white">$850</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '20%' }}></div>
              </div>
            </div>

            {/* Investments */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-lg">trending_up</span>
                  </div>
                  <span className="font-medium text-sm text-gray-900 dark:text-white">Investments</span>
                </div>
                <span className="font-bold text-sm text-gray-900 dark:text-white">$200</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '4.7%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};