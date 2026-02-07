import React, { useState, useEffect, useRef } from 'react';
import { AddMode } from '../types';

interface AddTransactionViewProps {
  onBack: () => void;
  initialMode?: AddMode;
}

export const AddTransactionView: React.FC<AddTransactionViewProps> = ({ onBack, initialMode = 'manual' }) => {
  const [mode, setMode] = useState<AddMode>(initialMode);
  const [amount, setAmount] = useState<string>('0.00');
  const [category, setCategory] = useState<string>('Food & Drink');
  const [isExpense, setIsExpense] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Keypad Logic
  const handleKeypadPress = (key: string) => {
    if (key === 'backspace') {
      setAmount(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
      return;
    }
    
    if (key === '.' && amount.includes('.')) return;
    
    if (amount === '0.00' || amount === '0') {
      setAmount(key === '.' ? '0.' : key);
    } else {
      setAmount(prev => prev + key);
    }
  };

  const handleCategorySelect = (newCategory: string) => {
    setCategory(newCategory);
    setMode('manual');
  };

  // Camera logic for Scan Mode
  useEffect(() => {
    if (mode === 'scan') {
      const startCamera = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' } 
          });
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (err) {
          console.error("Error accessing camera:", err);
          // Fallback or error handling could go here
        }
      };
      startCamera();
    } else {
      // Stop camera if not in scan mode
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    }

    return () => {
       if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [mode]);

  // 1. SCAN VIEW (Real Camera)
  if (mode === 'scan') {
    return (
      <div className="fixed inset-0 bg-black z-50 flex flex-col font-sans antialiased text-white overflow-hidden select-none animate-fade-in">
        <div className="relative h-full w-full flex flex-col">
          {/* Camera Viewport */}
          <div className="absolute inset-0 bg-neutral-900 overflow-hidden flex items-center justify-center">
             <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="absolute w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-black/10"></div>
          </div>

          <div className="relative z-10 flex flex-col h-full">
            <header className="pt-14 px-6 flex justify-between items-center">
              <button 
                onClick={() => setMode('manual')}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 active:scale-90 transition-transform"
              >
                <span className="material-symbols-outlined text-white">close</span>
              </button>
              <div className="flex gap-4">
                <button className="w-10 h-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                  <span className="material-symbols-outlined text-xl text-white">flash_off</span>
                </button>
              </div>
            </header>
            
            <div className="flex-grow flex items-center justify-center px-8 pointer-events-none">
              <div className="relative w-full max-w-[280px] aspect-[3/4]">
                <div className="corner-border top-0 left-0 rounded-tl-xl border-t-primary border-l-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
                <div className="corner-border top-0 right-0 rounded-tr-xl border-t-primary border-r-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
                <div className="corner-border bottom-0 left-0 rounded-bl-xl border-b-primary border-l-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
                <div className="corner-border bottom-0 right-0 rounded-br-xl border-b-primary border-r-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
                <div className="scanning-line"></div>
                <div className="absolute -bottom-16 left-0 right-0 text-center">
                  <p className="text-white/90 text-sm font-medium tracking-wide drop-shadow-md">Align receipt within frame</p>
                </div>
              </div>
            </div>
            
            <footer className="pb-16 px-10 flex items-center justify-between">
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-12 h-12 rounded-xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center group-active:scale-95 transition-all overflow-hidden">
                  <div className="w-8 h-8 rounded bg-gradient-to-tr from-zinc-800 to-zinc-600 border border-white/5"></div>
                </div>
                <span className="text-[10px] font-bold text-white/80 uppercase tracking-tighter">Gallery</span>
              </button>
              <button 
                onClick={() => setMode('manual')} // Simulate scan complete
                className="relative w-20 h-20 flex items-center justify-center group transition-transform active:scale-95"
              >
                <div className="absolute inset-0 rounded-full border-[5px] border-white/30"></div>
                <div className="w-16 h-16 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full border border-black/10 bg-white"></div>
                </div>
              </button>
              <button 
                onClick={() => setMode('manual')}
                className="flex flex-col items-center gap-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center group-active:scale-95 transition-all">
                  <span className="material-symbols-outlined text-white/90">edit</span>
                </div>
                <span className="text-[10px] font-bold text-white/80 uppercase tracking-tighter">Manual</span>
              </button>
            </footer>
          </div>
        </div>
      </div>
    );
  }

  // 2. VOICE VIEW
  if (mode === 'voice') {
    return (
      <div className="fixed inset-0 bg-background-light dark:bg-background-dark z-50 flex flex-col overflow-hidden animate-fade-in">
        <div className="h-12 w-full fixed top-0 left-0 bg-background-light/50 dark:bg-background-dark/50 backdrop-blur-md z-50"></div>
        
        {/* Top Controls */}
        <div className="pt-14 px-5 w-full flex justify-between items-center z-20">
             <button 
                onClick={() => setMode('manual')}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
                <span className="material-symbols-outlined text-gray-700 dark:text-gray-300">close</span>
            </button>
            <h1 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Recording</h1>
            <div className="w-10"></div>
        </div>

        <div className="flex-grow flex flex-col items-center justify-center w-full relative">
            {/* Animated Rings Background */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                 <div className="w-96 h-96 rounded-full border border-primary/5 animate-[ping_3s_linear_infinite] opacity-20"></div>
                 <div className="absolute w-80 h-80 rounded-full border border-primary/10 animate-[ping_3s_linear_infinite_1s] opacity-30"></div>
                 <div className="absolute w-64 h-64 rounded-full border border-primary/20 animate-[ping_3s_linear_infinite_2s] opacity-40"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center gap-10 w-full px-6">
                 {/* Visualizer */}
                 <div className="h-24 flex items-center justify-center gap-1.5">
                    {[...Array(15)].map((_, i) => (
                        <div 
                            key={i} 
                            className="w-1.5 bg-primary rounded-full animate-[pulse_1s_ease-in-out_infinite]" 
                            style={{ 
                                height: `${Math.max(16, Math.random() * 64)}px`,
                                animationDelay: `${i * 0.1}s` 
                            }}
                        ></div>
                    ))}
                 </div>

                 {/* Timer & Transcript */}
                 <div className="text-center space-y-4">
                    <div className="text-5xl font-bold text-gray-900 dark:text-white font-mono tracking-tighter">
                        00:04
                    </div>
                    <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xs mx-auto leading-relaxed animate-pulse">
                        Listening...
                    </p>
                 </div>
            </div>
        </div>

        {/* Bottom Action Area */}
        <div className="pb-16 pt-8 w-full flex flex-col items-center justify-center bg-gradient-to-t from-background-light dark:from-background-dark via-background-light dark:via-background-dark to-transparent z-20">
            <button 
                onClick={() => setMode('manual')}
                className="w-20 h-20 rounded-full bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30 flex items-center justify-center transition-transform active:scale-90"
            >
                <div className="w-8 h-8 bg-white rounded-md"></div>
            </button>
            <p className="mt-4 text-xs font-semibold text-gray-400">Tap to stop</p>
        </div>
      </div>
    );
  }

  // 3. CATEGORY VIEW
  if (mode === 'category') {
    return (
      <div className="fixed inset-0 bg-background-light dark:bg-background-dark z-50 flex flex-col animate-fade-in">
        <div className="h-12 w-full fixed top-0 left-0 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md z-50"></div>
        <div className="pt-14 px-5 max-w-md mx-auto w-full relative flex-grow flex flex-col pb-10">
          <header className="flex justify-between items-center mb-6 mt-2">
            <button 
              onClick={() => setMode('manual')}
              className="relative p-2 rounded-full bg-white dark:bg-card-dark shadow-soft hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined text-gray-700 dark:text-gray-200">close</span>
            </button>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Select Category</h1>
            <div className="w-10"></div>
          </header>
          <div className="relative mb-8">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
            <input className="w-full bg-white dark:bg-card-dark border-none rounded-2xl py-4 pl-12 pr-4 shadow-soft focus:ring-2 focus:ring-primary/20 text-sm placeholder:text-gray-400 dark:text-white transition-all outline-none" placeholder="Search categories..." type="text"/>
          </div>
          <div className="space-y-8 overflow-y-auto hide-scrollbar pb-10">
            <section>
              <h2 className="text-[13px] font-bold text-text-light-muted dark:text-text-dark-muted uppercase tracking-wider mb-3 px-1">General Categories</h2>
              <div className="bg-white dark:bg-card-dark rounded-2xl shadow-soft divide-y divide-gray-50 dark:divide-gray-800">
                {[
                  { name: 'Food & Drink', icon: 'restaurant', color: 'text-orange-600 bg-orange-100' },
                  { name: 'Shopping', icon: 'shopping_bag', color: 'text-blue-600 bg-blue-100' },
                  { name: 'Transport', icon: 'directions_car', color: 'text-green-600 bg-green-100' },
                  { name: 'Entertainment', icon: 'movie', color: 'text-purple-600 bg-purple-100' }
                ].map((item) => (
                  <button key={item.name} onClick={() => handleCategorySelect(item.name)} className="w-full flex items-center gap-4 p-4 transition-all hover:bg-gray-50 active:scale-[0.98]">
                    <div className={`h-10 w-10 rounded-xl ${item.color} flex items-center justify-center shrink-0`}>
                      <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    </div>
                    <span className="flex-grow text-left font-medium text-gray-900 dark:text-white">{item.name}</span>
                    <span className="material-symbols-outlined text-gray-300 dark:text-gray-600">chevron_right</span>
                  </button>
                ))}
              </div>
            </section>
            <section>
              <div className="flex items-center gap-2 mb-3 px-1">
                <h2 className="text-[13px] font-bold text-text-light-muted dark:text-text-dark-muted uppercase tracking-wider">My Goals</h2>
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded-md">LINKED</span>
              </div>
              <div className="bg-white dark:bg-card-dark rounded-2xl shadow-soft divide-y divide-gray-50 dark:divide-gray-800">
                 <button onClick={() => handleCategorySelect('Travel Fund')} className="w-full flex items-center gap-4 p-4 transition-all hover:bg-gray-50 active:scale-[0.98]">
                  <div className="h-10 w-10 rounded-xl bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                    <span className="material-symbols-outlined text-xl">flight</span>
                  </div>
                  <div>
                    <div className="text-left font-medium text-gray-900 dark:text-white">Europe Trip</div>
                    <div className="text-[11px] text-text-light-muted dark:text-text-dark-muted">Goal Progress: 65%</div>
                  </div>
                  <span className="ml-auto material-symbols-outlined text-gray-300 dark:text-gray-600">chevron_right</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  // 4. MANUAL VIEW (Main) + AI Modal
  return (
    <div className="h-full flex flex-col bg-background-light dark:bg-background-dark pt-4 pb-32 animate-fade-in relative">
      <div className="px-5 w-full relative flex-grow flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center mb-6 mt-2">
          <button onClick={onBack} className="relative p-2 rounded-full bg-white dark:bg-card-dark shadow-soft hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-gray-700 dark:text-gray-200">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Add Transaction</h1>
          <div className="w-10"></div> 
        </header>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <button onClick={() => setMode('ai')} className="flex flex-col items-center gap-2 group">
            <div className="w-14 h-14 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary shadow-soft group-active:scale-95 transition-all ring-1 ring-primary/20">
              <span className="material-symbols-outlined text-2xl">auto_awesome</span>
            </div>
            <span className="text-[11px] font-semibold text-gray-600 dark:text-gray-400">AI Input</span>
          </button>
          <button onClick={() => setMode('scan')} className="flex flex-col items-center gap-2 group">
            <div className="w-14 h-14 rounded-full bg-secondary/10 dark:bg-secondary/20 flex items-center justify-center text-secondary shadow-soft group-active:scale-95 transition-all ring-1 ring-secondary/20">
              <span className="material-symbols-outlined text-2xl">qr_code_scanner</span>
            </div>
            <span className="text-[11px] font-semibold text-gray-600 dark:text-gray-400">Scan</span>
          </button>
          <button onClick={() => setMode('voice')} className="flex flex-col items-center gap-2 group">
            <div className="w-14 h-14 rounded-full bg-accent/10 dark:bg-accent/20 flex items-center justify-center text-accent shadow-soft group-active:scale-95 transition-all ring-1 ring-accent/20">
              <span className="material-symbols-outlined text-2xl">mic</span>
            </div>
            <span className="text-[11px] font-semibold text-gray-600 dark:text-gray-400">Record</span>
          </button>
        </div>

        {/* Input Card */}
        <div className="bg-card-light dark:bg-card-dark rounded-2xl shadow-soft p-5 mb-4 flex-grow">
          <div className="flex flex-col items-center mb-6">
            <div className="flex bg-background-light dark:bg-gray-800 p-1 rounded-full mb-4">
              <button 
                onClick={() => setIsExpense(true)}
                className={`px-6 py-2 rounded-full text-sm font-semibold shadow-sm transition-all ${isExpense ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
              >
                Expense
              </button>
              <button 
                 onClick={() => setIsExpense(false)}
                 className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${!isExpense ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}
              >
                Income
              </button>
            </div>
            <div className="relative w-full text-center">
              <span className="absolute top-1/2 -translate-y-1/2 left-1/4 text-3xl font-bold text-gray-400">$</span>
              <input 
                className="w-full text-center text-5xl font-bold bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white p-0 outline-none" 
                readOnly 
                type="text" 
                value={amount}
              />
            </div>
          </div>

          <div className="space-y-4">
            <button onClick={() => setMode('category')} className="w-full flex items-center gap-4 bg-background-light dark:bg-gray-800/50 p-3 rounded-xl transition-transform active:scale-[0.99]">
              <div className="h-10 w-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
                <span className="material-symbols-outlined text-xl">lunch_dining</span>
              </div>
              <div className="flex-grow text-left">
                <label className="block text-xs font-medium text-text-light-muted dark:text-text-dark-muted mb-0.5">Category</label>
                <div className="w-full bg-transparent border-none p-0 text-sm font-semibold text-gray-900 dark:text-white focus:ring-0">
                   {category}
                </div>
              </div>
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </button>
            
            <div className="flex gap-4">
              <div className="flex-1 flex items-center gap-3 bg-background-light dark:bg-gray-800/50 p-3 rounded-xl">
                <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <span className="material-symbols-outlined text-lg">credit_card</span>
                </div>
                <div className="min-w-0">
                  <label className="block text-xs font-medium text-text-light-muted dark:text-text-dark-muted mb-0.5">Account</label>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">Main Card</div>
                </div>
              </div>
              <div className="flex-1 flex items-center gap-3 bg-background-light dark:bg-gray-800/50 p-3 rounded-xl">
                <div className="h-8 w-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                  <span className="material-symbols-outlined text-lg">calendar_today</span>
                </div>
                <div className="min-w-0">
                  <label className="block text-xs font-medium text-text-light-muted dark:text-text-dark-muted mb-0.5">Date</label>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">Today</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-background-light dark:bg-gray-800/50 p-3 rounded-xl">
              <span className="material-symbols-outlined text-gray-400 ml-1">edit_note</span>
              <input className="w-full bg-transparent border-none p-0 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-0 outline-none" placeholder="Add a note..." type="text"/>
            </div>
          </div>
        </div>
      </div>

      {/* Keypad */}
      <div className="bg-card-light dark:bg-card-dark rounded-t-3xl shadow-[0_-4px_20px_-2px_rgba(0,0,0,0.1)] w-full max-w-md mx-auto z-40 pb-safe">
        <div className="p-6 pb-8">
          <div className="grid grid-cols-3 gap-y-4 gap-x-8 mb-6">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0'].map(key => (
              <button 
                key={key} 
                onClick={() => handleKeypadPress(key)}
                className="text-2xl font-semibold text-gray-900 dark:text-white py-2 rounded-lg transition-colors active:bg-gray-100"
              >
                {key}
              </button>
            ))}
            <button 
                onClick={() => handleKeypadPress('backspace')}
                className="text-2xl font-semibold text-gray-900 dark:text-white py-2 rounded-lg transition-colors flex items-center justify-center active:bg-gray-100"
            >
              <span className="material-symbols-outlined">backspace</span>
            </button>
          </div>
          <button 
            onClick={onBack}
            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
          >
            <span>Save Transaction</span>
            <span className="material-symbols-outlined">check_circle</span>
          </button>
        </div>
      </div>

      {/* AI Modal Overlay */}
      {mode === 'ai' && (
        <div className="fixed inset-0 z-50 modal-overlay flex flex-col justify-end animate-fade-in">
          <div className="absolute inset-0" onClick={() => setMode('manual')}></div>
          <div className="bg-white dark:bg-card-dark bottom-sheet rounded-t-3xl w-full max-w-md mx-auto shadow-2xl relative z-10">
            <div className="w-12 h-1 bg-gray-200 dark:bg-gray-700 mx-auto mt-3 rounded-full"></div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-2xl">auto_awesome</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Smart AI Input</h2>
                  <p className="text-xs text-text-light-muted dark:text-text-dark-muted">Describe your transaction naturally</p>
                </div>
              </div>
              <div className="relative mb-8">
                <textarea 
                    className="w-full h-40 p-4 bg-gray-50 dark:bg-gray-800/50 border-none rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary/20 text-lg leading-relaxed resize-none transition-all outline-none" 
                    placeholder="e.g. Spent $25 on dinner at the beach yesterday"
                ></textarea>
                {/* Removed watermark icon as requested */}
              </div>
              <button 
                onClick={() => setMode('manual')}
                className="w-full bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center gap-3 text-lg mb-4 group"
              >
                <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">bolt</span>
                <span>Process with AI</span>
              </button>
              <div className="flex flex-wrap gap-2 justify-center pb-2">
                <span className="text-[11px] px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded-full">"Coffee at Starbucks for $5"</span>
                <span className="text-[11px] px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded-full">"Sent $50 to Mom via Venmo"</span>
              </div>
            </div>
            <div className="h-8 flex justify-center items-center">
                <div className="h-1.5 w-32 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};