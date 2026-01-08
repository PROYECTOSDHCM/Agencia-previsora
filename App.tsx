
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { MassiveAffiliation } from './pages/MassiveAffiliation';
import { ThreeWayAudit } from './pages/ThreeWayAudit';
import { translations } from './i18n';
import { Menu, UserCircle } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoaded, setIsLoaded] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const toggleLang = () => setLang(prev => prev === 'es' ? 'en' : 'es');

  if (!isLoaded) return (
    <div className="h-screen w-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4 shadow-xl shadow-blue-500/10"></div>
            <p className="text-slate-400 dark:text-slate-500 text-sm font-bold animate-pulse tracking-widest uppercase px-6">Sincronizando Bóveda Bancaria Inteligente...</p>
        </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard lang={lang} />;
      case 'afiliacion': return <MassiveAffiliation />;
      case 'auditoria': return <ThreeWayAudit />;
      case 'tramites': return <div className="p-4 md:p-10 text-slate-400 dark:text-slate-600 italic font-medium">{translations[lang].tramites} - En Construcción</div>;
      case 'riesgos': return <div className="p-4 md:p-10 text-slate-400 dark:text-slate-600 italic font-medium">{translations[lang].riesgos} - En Construcción</div>;
      default: return <Dashboard lang={lang} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col lg:flex-row transition-colors duration-300">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        theme={theme} 
        toggleTheme={toggleTheme}
        lang={lang}
        toggleLang={toggleLang}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 text-slate-600 dark:text-slate-300"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white text-[10px] font-bold">P+</span>
            <span className="font-extrabold text-sm tracking-tight text-slate-800 dark:text-white">Previsional Pro</span>
          </div>
          <button className="text-slate-400">
            <UserCircle size={24} />
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 transition-all">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
          
          <footer className="mt-16 md:mt-24 border-t border-slate-200 dark:border-slate-800 pt-8 pb-10 flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest text-center sm:text-left">
              <div>Ecosistema Previsional Pro © 2024</div>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-sm shadow-emerald-500/50"></span>
                      Estado: Supabase Active
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-blue-600 dark:text-blue-400">
                      Agente IA: Monitoring On
                  </div>
              </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
