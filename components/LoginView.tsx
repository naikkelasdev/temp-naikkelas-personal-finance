import React from 'react';

export const LoginView: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-primary-light dark:text-text-primary-dark min-h-screen relative flex items-center justify-center p-6 overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-purple-100/80 to-transparent dark:from-purple-900/20 -z-10 pointer-events-none"></div>
      <main className="w-full max-w-sm flex flex-col items-center z-10">
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30 mb-6 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <span className="material-symbols-outlined text-white text-4xl">account_balance_wallet</span>
          </div>
          <h1 className="text-3xl font-bold mb-2 text-center tracking-tight">Welcome Back</h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-center text-sm">Sign in to manage your wealth</p>
        </div>
        <form className="w-full space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="group">
            <label className="block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark ml-1 mb-1.5 uppercase tracking-wider">Email</label>
            <div className="relative">
              <input className="w-full bg-card-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark rounded-2xl py-4 pl-5 pr-12 shadow-soft border-transparent focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-gray-400 font-medium" placeholder="name@example.com" type="email" />
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">mail</span>
            </div>
          </div>
          <div className="group">
            <label className="block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark ml-1 mb-1.5 uppercase tracking-wider">Password</label>
            <div className="relative">
              <input className="w-full bg-card-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark rounded-2xl py-4 pl-5 pr-12 shadow-soft border-transparent focus:border-primary focus:ring-0 outline-none transition-all placeholder:text-gray-400 font-medium" placeholder="••••••••" type="password" />
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">lock</span>
            </div>
          </div>
          <button className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-purple-500/30 hover:bg-purple-600 active:scale-[0.98] transition-all duration-200 mt-4 text-lg">
            Login
          </button>
          <div className="flex flex-col items-center space-y-4 pt-2">
            <a className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors" href="#">Forgot Password?</a>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
              Don't have an account? <a className="text-primary font-semibold hover:text-purple-600 ml-1" href="#">Sign Up</a>
            </p>
          </div>
        </form>
        <div className="w-full mt-12">
          <div className="relative flex items-center gap-4 mb-6">
            <div className="h-px bg-gray-200 dark:bg-gray-700 flex-1"></div>
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">Or login with</span>
            <div className="h-px bg-gray-200 dark:bg-gray-700 flex-1"></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 bg-card-light dark:bg-card-dark py-3.5 rounded-2xl shadow-soft hover:bg-gray-50 dark:hover:bg-gray-800 transition border border-transparent hover:border-gray-200 dark:hover:border-gray-700 group">
              <span className="material-symbols-outlined text-2xl text-text-primary-light dark:text-text-primary-dark group-hover:scale-110 transition-transform">face</span>
              <span className="text-sm font-medium">Face ID</span>
            </button>
            <button className="flex items-center justify-center gap-2 bg-card-light dark:bg-card-dark py-3.5 rounded-2xl shadow-soft hover:bg-gray-50 dark:hover:bg-gray-800 transition border border-transparent hover:border-gray-200 dark:hover:border-gray-700 group">
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.52 12.2727C23.52 11.4273 23.4436 10.6182 23.3018 9.81818H12V14.4545H18.4582C18.1855 15.9273 17.3455 17.1818 16.0909 18.0273V21H19.9636C22.2218 18.9 23.52 15.8182 23.52 12.2727Z" fill="#4285F4"></path>
                <path d="M12 24C15.24 24 17.9673 22.9091 19.9636 21.0545L16.0909 18.0273C15.0109 18.7636 13.6255 19.1727 12 19.1727C8.86909 19.1727 6.21818 17.0727 5.26909 14.2091H1.26545V17.3182C3.26182 21.2727 7.34182 24 12 24Z" fill="#34A853"></path>
                <path d="M5.26909 14.2091C5.02909 13.4818 4.90909 12.7091 4.90909 11.9182C4.90909 11.1273 5.02909 10.3545 5.26909 9.62727V6.51819H1.26545C0.458182 8.12727 0 9.98182 0 11.9182C0 13.8545 0.458182 15.7091 1.26545 17.3182L5.26909 14.2091Z" fill="#FBBC05"></path>
                <path d="M12 4.77273C13.7673 4.77273 15.3491 5.37273 16.6036 6.57273L20.0727 3.10909C17.9564 1.14545 15.24 0 12 0C7.34182 0 3.26182 2.72727 1.26545 6.68182L5.26909 9.79091C6.21818 6.92727 8.86909 4.77273 12 4.77273Z" fill="#EA4335"></path>
              </svg>
              <span className="text-sm font-medium">Google</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};