import React from 'react';
import { RECENT_TRANSACTIONS } from '../constants';
import { AddMode } from '../types';

interface HomeViewProps {
  onNavigateToAdd: (mode: AddMode) => void;
  onNavigateToTransactions: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigateToAdd, onNavigateToTransactions }) => {
  return (
    <div className="pt-4 px-6 pb-32 animate-fade-in">
      {/* Header */}
      <header className="flex justify-between items-center mb-6 mt-2">
        <div>
          <p className="text-sm text-gray-500 font-medium">Good Morning,</p>
          <h1 className="text-2xl font-bold text-gray-900">Alex Johnson</h1>
        </div>
        <button className="relative p-2 rounded-full bg-white shadow-soft hover:scale-105 transition-transform">
          <span className="material-symbols-outlined text-gray-700">notifications</span>
          <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </header>

      {/* Hero Card */}
      <div className="bg-primary relative overflow-hidden rounded-3xl p-6 mb-6 shadow-lg shadow-primary/30 text-white">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-900 opacity-20 rounded-full blur-xl"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-indigo-100 text-sm font-medium mb-1">Total Balance</p>
              <h2 className="text-4xl font-bold tracking-tight">$24,592.48</h2>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
              <span className="material-symbols-outlined text-white">account_balance_wallet</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm">
              <span className="material-symbols-outlined text-green-300 text-sm">trending_up</span>
              <span className="text-sm font-semibold text-green-300">+2.4%</span>
              <span className="text-xs text-indigo-100 ml-1">vs last month</span>
            </div>
            <div className="text-right">
              <p className="text-xs text-indigo-100 opacity-80">Net Worth</p>
              <p className="text-lg font-semibold">$142,850</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Tip */}
      <div className="flex items-start gap-3 px-1 mb-8 bg-purple-50 p-4 rounded-xl border border-purple-100">
        <span className="material-symbols-outlined text-primary text-xl animate-pulse">auto_awesome</span>
        <p className="text-sm text-gray-700 leading-relaxed">
          <span className="font-bold text-primary">AI Tip:</span> "Financial freedom is a mental state before it is a monetary one."
        </p>
      </div>

      {/* Action Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <ActionButton onClick={() => onNavigateToAdd('ai')} icon="auto_awesome" label="AI Input" color="bg-primary/10 text-primary" />
        <ActionButton onClick={() => onNavigateToAdd('scan')} icon="qr_code_scanner" label="Scan" color="bg-secondary/10 text-secondary" />
        <ActionButton onClick={() => onNavigateToAdd('voice')} icon="mic" label="Record" color="bg-accent/10 text-accent" />
        <ActionButton onClick={() => onNavigateToAdd('manual')} icon="edit_note" label="Manual" color="bg-rose-100 text-rose-500" />
      </div>

      {/* Recent Transactions */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
          <button 
            onClick={onNavigateToTransactions}
            className="text-sm text-primary font-semibold hover:opacity-80 transition-opacity"
          >
            See All
          </button>
        </div>
        
        <div className="space-y-3">
          {RECENT_TRANSACTIONS.map((transaction) => (
            <div key={transaction.id} className="bg-white p-4 rounded-2xl shadow-card flex items-center justify-between transition-transform hover:scale-[1.01]">
              <div className="flex items-center gap-4">
                <div className={`${transaction.color} w-12 h-12 flex items-center justify-center rounded-full`}>
                  <span className="material-symbols-outlined text-xl">{transaction.icon}</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{transaction.title}</p>
                  <p className="text-xs text-gray-500">{transaction.date}</p>
                </div>
              </div>
              <span className={`font-bold text-sm ${transaction.type === 'expense' ? 'text-gray-900' : 'text-green-600'}`}>
                {transaction.type === 'expense' ? '-' : '+'}${transaction.amount.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ActionButton: React.FC<{ icon: string; label: string; color: string; onClick: () => void }> = ({ icon, label, color, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-center gap-2 group">
    <div className={`w-16 h-16 rounded-[20px] ${color} flex items-center justify-center shadow-sm group-active:scale-95 transition-all`}>
      <span className="material-symbols-outlined text-2xl">{icon}</span>
    </div>
    <span className="text-xs font-semibold text-gray-600 group-hover:text-gray-900">{label}</span>
  </button>
);