import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ACTIVE_GOALS, PORTFOLIO_DATA } from '../constants';
import { Goal } from '../types';
import { CreateGoalView } from './CreateGoalView';
import { GoalDetailView } from './GoalDetailView';

type WalletSubView = 'list' | 'create' | 'detail';

export const WalletView: React.FC = () => {
  const [subView, setSubView] = useState<WalletSubView>('list');
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);

  const handleGoalClick = (goal: Goal) => {
    setSelectedGoal(goal);
    setSubView('detail');
  };

  const handleBack = () => {
    setSubView('list');
    setSelectedGoal(null);
  };

  if (subView === 'create') {
    return <CreateGoalView onBack={handleBack} />;
  }

  if (subView === 'detail' && selectedGoal) {
    return <GoalDetailView goal={selectedGoal} onBack={handleBack} />;
  }

  return (
    <div className="h-full flex flex-col bg-background-light dark:bg-background-dark animate-fade-in">
      {/* Top Header Section */}
      <div className="pt-8 px-6 pb-2 flex justify-between items-center z-10 sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Naikkelas Finance</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Focus on your future</p>
        </div>
        <button className="relative w-10 h-10 rounded-full bg-white dark:bg-card-dark shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">person</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar px-6 pb-32 pt-4">
        {/* Portfolio Allocation Card */}
        <div className="mb-6">
          <div className="bg-white dark:bg-card-dark rounded-[2rem] p-5 shadow-sm border border-gray-100 dark:border-gray-700/50">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Portfolio Allocation</h2>
              <span className="text-xs font-semibold text-primary bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-full">+4.2%</span>
            </div>
            
            <div className="flex items-center gap-5">
              <div className="flex-1">
                <p className="text-[10px] text-gray-500 font-medium mb-1">Total Assets</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">$142,580.00</h3>
              </div>
              
              <div className="relative w-16 h-16 flex items-center justify-center">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={PORTFOLIO_DATA}
                            innerRadius={22}
                            outerRadius={30}
                            paddingAngle={5}
                            dataKey="value"
                            startAngle={90}
                            endAngle={-270}
                            cornerRadius={3}
                            stroke="none"
                        >
                            {PORTFOLIO_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="material-symbols-outlined text-gray-400 text-lg">donut_small</span>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="w-full h-2 rounded-full flex overflow-hidden">
                <div className="h-full bg-primary w-[60%]"></div>
                <div className="h-full bg-amber-400 w-[25%]"></div>
                <div className="h-full bg-emerald-500 w-[15%]"></div>
              </div>
              
              <div className="flex justify-between items-center text-[10px] font-bold">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                  <span className="text-gray-600 dark:text-gray-400">Stocks 60%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  <span className="text-gray-600 dark:text-gray-400">Crypto 25%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-gray-600 dark:text-gray-400">Cash 15%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add Goal Button */}
        <button 
          onClick={() => setSubView('create')}
          className="w-full mb-8 bg-primary text-white p-4 rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined">add_circle</span>
          <span className="font-semibold text-sm">Add New Goal</span>
        </button>

        {/* Active Goals Grid */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest px-1">Active Goals</h2>
          <div className="grid grid-cols-2 gap-3">
            {ACTIVE_GOALS.map((goal) => {
                const percentage = Math.round((goal.currentAmount / goal.targetAmount) * 100);
                const colorClass = goal.color.split(' ')[0]; // Extract text-color class
                const bgClass = goal.color.split(' ')[1]; // Extract bg-color class
                // Heuristic for progress bar color based on text color class
                const progressColor = colorClass.replace('text-', 'bg-').replace('-600', '-500');

                return (
                    <div 
                      key={goal.id} 
                      onClick={() => handleGoalClick(goal)}
                      className={`bg-white dark:bg-card-dark rounded-3xl p-4 shadow-sm border border-gray-100 dark:border-gray-700/50 flex flex-col gap-3 cursor-pointer transition-transform active:scale-[0.98] ${goal.status === 'paused' ? 'opacity-80' : ''}`}
                    >
                        <div className="flex justify-between items-start">
                            <div className={`w-10 h-10 rounded-xl ${bgClass} dark:bg-opacity-10 flex items-center justify-center ${colorClass}`}>
                                <span className="material-symbols-outlined text-xl">{goal.icon}</span>
                            </div>
                            <button className="text-gray-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-xl">more_vert</span>
                            </button>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white text-sm truncate">{goal.title}</h3>
                            <p className="text-[10px] text-gray-500 font-medium">{goal.subtitle}</p>
                        </div>
                        <div className="mt-1">
                            <div className="flex justify-between text-[10px] mb-1.5 font-bold">
                                <span className="text-gray-900 dark:text-white">${(goal.targetAmount / 1000).toFixed(1)}k</span>
                                <span className={`${colorClass}`}>{percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
                                <div className={`${progressColor} h-1.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
                            </div>
                        </div>
                    </div>
                );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};