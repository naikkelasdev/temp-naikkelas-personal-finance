import React, { useState } from 'react';
import { Goal } from '../types';

interface GoalDetailViewProps {
  goal: Goal;
  onBack: () => void;
}

export const GoalDetailView: React.FC<GoalDetailViewProps> = ({ goal, onBack }) => {
  const [showMilestone, setShowMilestone] = useState(false);
  
  const percentage = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));

  return (
    <div className="h-full bg-background-light dark:bg-background-dark flex flex-col animate-fade-in relative overflow-hidden">
        {/* Header Image */}
        <div className="relative w-full h-[340px] shrink-0">
            <img alt="Goal" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1499856871940-a09627c6d7db?q=80&w=2070&auto=format&fit=crop" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-transparent"></div>
            
            <div className="absolute top-4 left-0 w-full px-6 flex justify-between items-center z-20 pt-2">
                <button 
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/30 transition-all active:scale-95"
                >
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/30 transition-all active:scale-95">
                    <span className="material-symbols-outlined">more_horiz</span>
                </button>
            </div>
        </div>

        {/* Content Card */}
        <div className="flex-1 bg-background-light dark:bg-background-dark -mt-12 rounded-t-[2.5rem] relative z-10 flex flex-col shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
            <div className="w-full flex justify-center pt-4 pb-2">
                <div className="w-12 h-1.5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
            </div>
            
            <div className="flex-1 overflow-y-auto hide-scrollbar px-6 pb-24">
                <div className="text-center mb-8 mt-2">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">{goal.title}</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-medium">{goal.subtitle}</p>
                </div>

                <div className="bg-white dark:bg-card-dark rounded-[1.5rem] p-6 shadow-sm border border-gray-100 dark:border-gray-800 mb-6 relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose-50 dark:bg-rose-900/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="flex flex-col items-center mb-6 relative z-10">
                        <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Current Balance</span>
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-4xl font-bold text-gray-900 dark:text-white tracking-tight">${goal.currentAmount.toLocaleString()}</span>
                            <span className="text-lg text-gray-400 font-medium">/ ${goal.targetAmount.toLocaleString()}</span>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <div className="flex mb-2 items-center justify-between text-xs font-semibold">
                            <span className="text-rose-500 bg-rose-50 dark:bg-rose-500/10 px-2.5 py-1 rounded-lg">Target 2025</span>
                            <span className="text-rose-500">{percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-3 overflow-hidden">
                            <div className="bg-rose-500 h-3 rounded-full shadow-[0_0_10px_rgba(244,63,94,0.4)]" style={{ width: `${percentage}%` }}></div>
                        </div>
                    </div>
                </div>

                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 px-1">Details</h3>
                <div className="space-y-3 mb-8">
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-card-dark rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-rose-100 dark:hover:border-rose-900/30 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center text-rose-500">
                                <span className="material-symbols-outlined text-[20px]">pie_chart</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Allocation</span>
                                <span className="text-sm font-semibold text-gray-900 dark:text-white">From Income</span>
                            </div>
                        </div>
                        <span className="text-sm font-bold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800 px-3 py-1 rounded-lg">10%</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-card-dark rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-rose-100 dark:hover:border-rose-900/30 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center text-rose-500">
                                <span className="material-symbols-outlined text-[20px]">payments</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Contribution</span>
                                <span className="text-sm font-semibold text-gray-900 dark:text-white">Monthly</span>
                            </div>
                        </div>
                        <span className="text-sm font-bold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800 px-3 py-1 rounded-lg">$200</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-card-dark rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-rose-100 dark:hover:border-rose-900/30 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center text-rose-500">
                                <span className="material-symbols-outlined text-[20px]">event</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Completion</span>
                                <span className="text-sm font-semibold text-gray-900 dark:text-white">Estimated Date</span>
                            </div>
                        </div>
                        <span className="text-sm font-bold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800 px-3 py-1 rounded-lg">Aug 2025</span>
                    </div>
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="absolute bottom-0 w-full bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md px-6 pb-8 pt-4 border-t border-gray-200/50 dark:border-gray-800/50">
                 <div className="space-y-3">
                    <button 
                        onClick={() => setShowMilestone(true)}
                        className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-rose-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined text-[20px]">add_circle</span>
                        Add Funds
                    </button>
                    <button className="w-full bg-transparent hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 font-medium py-3 rounded-2xl border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-all">
                        Edit Goal
                    </button>
                </div>
            </div>
        </div>

        {/* Milestone Modal */}
        {showMilestone && (
            <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-gray-900/30 backdrop-blur-sm animate-fade-in">
                <div className="bg-white dark:bg-card-dark w-full rounded-[2rem] p-6 shadow-2xl relative overflow-hidden flex flex-col items-center text-center ring-1 ring-white/50 dark:ring-white/10 animate-[slideUp_0.4s_ease-out]">
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <svg className="absolute top-4 left-4 w-4 h-4 text-yellow-400 rotate-12 animate-pulse" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path></svg>
                        <div className="absolute top-12 left-10 w-2 h-2 bg-blue-500 rounded-full opacity-80"></div>
                        <svg className="absolute top-6 right-8 w-3 h-6 text-rose-400 -rotate-45" fill="currentColor" viewBox="0 0 24 24"><rect height="24" rx="4" width="24"></rect></svg>
                        <div className="absolute top-16 right-5 w-3 h-3 bg-purple-400 rounded-full opacity-60"></div>
                        <svg className="absolute bottom-20 left-6 w-5 h-5 text-green-400 rotate-45 opacity-70" fill="currentColor" viewBox="0 0 24 24"><path d="M2 12L12 2L22 12L12 22L2 12Z"></path></svg>
                        <div className="absolute bottom-12 right-12 w-2 h-4 bg-orange-400 -rotate-12 rounded-full opacity-80"></div>
                    </div>
                    <div className="relative w-24 h-24 mb-5 flex items-center justify-center">
                        <div className="absolute inset-0 bg-rose-50 dark:bg-rose-500/10 rounded-full animate-pulse"></div>
                        <div className="absolute inset-2 bg-white dark:bg-card-dark rounded-full shadow-sm flex items-center justify-center ring-4 ring-rose-50 dark:ring-rose-500/5">
                            <span className="text-5xl filter drop-shadow-sm">🗼</span>
                        </div>
                        <span className="absolute -top-1 -right-1 text-2xl animate-bounce" style={{ animationDelay: '0.1s' }}>✨</span>
                        <span className="absolute top-0 -left-2 text-xl animate-bounce" style={{ animationDelay: '0.3s' }}>🎉</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight leading-tight">Goal Milestone<br/>Reached!</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 px-4 leading-relaxed">
                        You've saved <span className="text-rose-500 font-bold">25%</span> of your <br/>Europe Trip goal! Keep it up!
                    </p>
                    <div className="w-full bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 mb-6 border border-gray-100 dark:border-gray-700">
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Updated Progress</span>
                            <span className="text-sm font-bold text-gray-900 dark:text-white">25%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                            <div className="bg-gradient-to-r from-rose-400 to-rose-600 h-2.5 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.5)]" style={{ width: '25%' }}></div>
                        </div>
                    </div>
                    <div className="w-full space-y-3">
                        <button 
                            onClick={() => setShowMilestone(false)}
                            className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-rose-500/25 active:scale-[0.98] transition-all"
                        >
                            Amazing!
                        </button>
                        <button 
                             onClick={() => setShowMilestone(false)}
                             className="w-full bg-transparent hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 font-medium py-3 rounded-xl transition-colors"
                        >
                            Share Progress
                        </button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};