import React, { useState } from 'react';
import { Tab, AddMode } from './types';
import { Navigation } from './components/Navigation';
import { HomeView } from './components/HomeView';
import { BudgetView } from './components/BudgetView';
import { WalletView } from './components/WalletView';
import { ProfileView } from './components/ProfileView';
import { AddTransactionView } from './components/AddTransactionView';
import { TransactionsView } from './components/TransactionsView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Home);
  const [addMode, setAddMode] = useState<AddMode>('manual');
  const [transactionsFilter, setTransactionsFilter] = useState<string>('All');

  const handleNavigateToAdd = (mode: AddMode) => {
    setAddMode(mode);
    setActiveTab(Tab.Add);
  };

  const handleNavigateToTransactions = (filter: string = 'All') => {
    setTransactionsFilter(filter);
    setActiveTab(Tab.Transactions);
  }

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Home:
        return <HomeView onNavigateToAdd={handleNavigateToAdd} onNavigateToTransactions={() => handleNavigateToTransactions('All')} />;
      case Tab.Budget:
        return <BudgetView 
            onNavigateToWallet={() => setActiveTab(Tab.Wallet)} 
            onNavigateToTransactions={(filter) => handleNavigateToTransactions(filter)}
        />;
      case Tab.Wallet:
        return <WalletView />;
      case Tab.Profile:
        return <ProfileView />;
      case Tab.Add:
        return <AddTransactionView initialMode={addMode} onBack={() => setActiveTab(Tab.Home)} />; 
      case Tab.Transactions:
        return <TransactionsView initialFilter={transactionsFilter} />;
      default:
        return <HomeView onNavigateToAdd={handleNavigateToAdd} onNavigateToTransactions={() => handleNavigateToTransactions('All')} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background relative shadow-2xl sm:rounded-[40px] overflow-hidden sm:my-10 sm:h-[844px] sm:border-[8px] sm:border-gray-900">
        {/* Status Bar simulation for desktop view context */}
        <div className="hidden sm:flex justify-between items-end px-8 pb-2 pt-4 bg-transparent absolute top-0 w-full z-50 pointer-events-none text-black">
            <span className="text-sm font-semibold">9:41</span>
            <div className="flex items-center space-x-1.5">
                <span className="material-symbols-outlined text-[18px]">signal_cellular_alt</span>
                <span className="material-symbols-outlined text-[18px]">wifi</span>
                <span className="material-symbols-outlined text-[18px]">battery_full</span>
            </div>
        </div>

      <main className="h-full overflow-y-auto hide-scrollbar sm:pt-8">
        {renderContent()}
      </main>

      {/* Hide navigation on full-screen modes if necessary, but keep it for Manual View. 
          The design for Add Transaction often hides the main bottom nav or overlays it. 
          Given the designs provided, 'Add Transaction' looks like a full screen flow. 
          I will hide the bottom nav when activeTab is Add. 
      */}
      {activeTab !== Tab.Add && (
        <Navigation activeTab={activeTab === Tab.Transactions ? Tab.Home : activeTab} onTabChange={(tab) => {
          if (tab === Tab.Add) setAddMode('manual');
          setActiveTab(tab);
        }} />
      )}
    </div>
  );
};

export default App;