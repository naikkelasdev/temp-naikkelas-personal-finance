import React from 'react';

export const ProfileView: React.FC = () => {
  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="pt-8 pb-6 px-6 flex justify-between items-center sticky top-0 z-10 bg-background/80 backdrop-blur-md">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Profile</h1>
        <button className="p-2 rounded-full hover:bg-gray-200 transition-colors">
          <span className="material-symbols-outlined text-2xl text-gray-500">notifications_none</span>
        </button>
      </header>

      <main className="px-6 space-y-6">
        {/* Avatar Card */}
        <div className="bg-white rounded-3xl p-6 shadow-soft flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-blue-50 to-purple-50 opacity-100 z-0"></div>
          
          <div className="relative z-10 mt-4">
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover bg-gray-200 flex items-center justify-center text-4xl">
                 👩‍💼
              </div>
              <button className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full shadow-lg border-2 border-white hover:bg-blue-600 transition-colors">
                <span className="material-symbols-outlined text-sm font-bold">edit</span>
              </button>
            </div>
            
            <h2 className="mt-4 text-xl font-bold text-gray-900">Sophia Anderson</h2>
            <p className="text-gray-500 text-sm">sophia.anderson@example.com</p>
            
            <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-semibold">
              <span className="material-symbols-outlined text-sm mr-1">verified</span>
              Premium Member
            </div>
          </div>
        </div>

        {/* Settings List */}
        <section>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-2">General</h3>
          <div className="bg-white rounded-3xl shadow-soft overflow-hidden divide-y divide-gray-50">
            <ProfileMenuItem icon="person" color="text-primary bg-blue-50" title="Account Settings" subtitle="Personal info, email, preferences" />
            <ProfileMenuItem icon="star" color="text-purple-500 bg-purple-50" title="Subscription Plan" subtitle="Manage your premium features" />
            <ProfileMenuItem icon="send" color="text-sky-500 bg-sky-50" title="Connect Telegram" subtitle="Real-time alerts and AI insights" />
          </div>
        </section>

        {/* Sign Out */}
        <button className="w-full bg-red-50 text-red-500 font-bold py-4 rounded-2xl shadow-sm hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">logout</span>
          Sign Out
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">
            Version 2.5.0 (Build 1024)
        </p>
      </main>
    </div>
  );
};

const ProfileMenuItem: React.FC<{ icon: string; color: string; title: string; subtitle: string }> = ({ icon, color, title, subtitle }) => (
  <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors group">
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center`}>
        <span className="material-symbols-outlined text-xl">{icon}</span>
      </div>
      <div className="text-left">
        <p className="font-bold text-gray-900 text-sm">{title}</p>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
    </div>
    <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">chevron_right</span>
  </button>
);