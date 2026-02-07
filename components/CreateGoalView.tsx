import React from 'react';

interface CreateGoalViewProps {
  onBack: () => void;
}

export const CreateGoalView: React.FC<CreateGoalViewProps> = ({ onBack }) => {
  return (
    <div className="h-full bg-background-light dark:bg-background-dark flex flex-col pt-4 pb-32 animate-fade-in relative px-6">
      <header className="flex items-center gap-4 mb-6 mt-2 relative z-10">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white dark:bg-card-dark shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Create New Goal</h1>
      </header>

      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Set up your target and let AI help you reach it faster.</p>
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest ml-1">Goal Name</label>
            <div className="group bg-white dark:bg-card-dark rounded-2xl p-1 border border-gray-100 dark:border-gray-700 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 transition-all shadow-sm">
              <div className="flex items-center px-4 h-14">
                <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-400 mr-3">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </div>
                <input className="w-full bg-transparent border-none p-0 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-0 text-sm font-semibold outline-none" placeholder="e.g. Dream Car" type="text"/>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest ml-1">Target Amount</label>
            <div className="flex gap-3">
              <div className="w-[100px] bg-white dark:bg-card-dark rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm relative flex items-center justify-center group focus-within:border-primary transition-colors">
                <select className="w-full h-14 bg-transparent border-none text-gray-900 dark:text-white font-bold text-center focus:ring-0 appearance-none pl-4 pr-8 text-sm outline-none">
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                  <option>JPY</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 text-gray-400 pointer-events-none text-sm group-hover:text-primary transition-colors">expand_more</span>
              </div>
              <div className="flex-1 bg-white dark:bg-card-dark rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 transition-all flex items-center px-4 h-14">
                <input className="w-full bg-transparent border-none p-0 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-0 text-lg font-bold outline-none" placeholder="0.00" type="number"/>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest ml-1">Target Date</label>
            <div className="relative bg-white dark:bg-card-dark rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 transition-all h-14 flex items-center px-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-primary mr-3 pointer-events-none">
                <span className="material-symbols-outlined text-[20px]">calendar_month</span>
              </div>
              <input className="w-full bg-transparent border-none p-0 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-0 text-sm font-medium opacity-90 outline-none" type="date"/>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest ml-1">Goal Category</label>
            <div className="relative group">
              <button className="w-full bg-white dark:bg-card-dark rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm h-14 flex items-center px-4 justify-between cursor-pointer focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none text-left" type="button">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                    <span className="material-symbols-outlined text-[20px]">flight_takeoff</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">Travel</span>
                    <span className="text-[10px] text-gray-400">Vacation, Trips</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-400 group-hover:text-primary transition-colors">expand_more</span>
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest ml-1">Initial Deposit</label>
            <div className="bg-white dark:bg-card-dark rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 transition-all h-14 flex items-center px-4">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center text-amber-600 mr-3">
                <span className="material-symbols-outlined text-[20px]">savings</span>
              </div>
              <span className="text-gray-900 dark:text-white font-semibold mr-1">$</span>
              <input className="w-full bg-transparent border-none p-0 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-0 text-sm font-medium outline-none" placeholder="0" type="number"/>
            </div>
            <p className="text-[10px] text-gray-400 ml-1">Optional start amount to kickstart your goal.</p>
          </div>
        </form>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-xl px-6 pb-8 pt-4 z-20 border-t border-gray-200/50 dark:border-gray-800/50">
        <button 
          onClick={onBack}
          className="w-full bg-primary hover:bg-primary-dark text-white h-14 rounded-2xl font-bold shadow-lg shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <span>Create Goal</span>
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
        </button>
      </div>
    </div>
  );
};