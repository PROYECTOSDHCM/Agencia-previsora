
import React, { useState, MouseEvent } from 'react';
import { StatCard } from '../components/StatCard';
import { Users, FileCheck, AlertTriangle, Activity, ShieldAlert, RefreshCw } from 'lucide-react';
import { translations } from '../i18n';

interface DashboardProps {
  lang: 'es' | 'en';
}

export const Dashboard: React.FC<DashboardProps> = ({ lang }) => {
  const t = translations[lang];
  const [aiCoords, setAiCoords] = useState({ x: 0, y: 0 });
  const [isAiHovered, setIsAiHovered] = useState(false);

  const handleAiMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setAiCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div className="space-y-10 sm:space-y-14 pb-20">
      <header className="px-2 sm:px-0">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-blue-600 dark:text-blue-500 tracking-tight leading-tight">
          {t.operativeConsole}
        </h2>
        <p className="text-base sm:text-xl text-slate-500 dark:text-slate-400 font-medium mt-3">
          {t.integrityAudit}
        </p>
      </header>

      {/* System Status Visual - Liquid Glass Effect */}
      <section className="flex flex-col items-center justify-center py-8 sm:py-12 space-y-14">
        {/* Liquid White Card */}
        <div className="relative group">
          <div className="absolute -inset-10 bg-blue-500/15 rounded-[5rem] blur-[100px] group-hover:opacity-100 transition duration-1000 opacity-60"></div>
          <div className="relative glass-white liquid-layer w-56 h-56 sm:w-72 sm:h-72 rounded-[3.5rem] shadow-2xl flex flex-col items-center justify-center gap-8 border border-white/80 transition-transform duration-700 group-hover:scale-105">
            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-slate-900 dark:bg-slate-950 rounded-[2.5rem] flex items-center justify-center text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/5">
              <RefreshCw size={56} className="animate-spin-slow text-cyan-400" />
            </div>
            <span className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-[0.2em]">{t.system}</span>
          </div>
        </div>

        {/* Steps - Liquid Dark Pills */}
        <div className="w-full max-w-lg space-y-6 px-4 sm:px-0">
          {[t.logIn, t.middle, t.finalOutput].map((step, idx) => (
            <div 
              key={idx} 
              className="glass-dark liquid-layer rounded-full px-12 py-6 sm:py-7 flex items-center justify-center shadow-2xl hover:bg-slate-900/90 transition-all active:scale-95 cursor-pointer border border-white/10 group"
            >
              <span className="text-sm sm:text-lg font-bold tracking-tight text-white text-center">
                {step.split(' ').map((word, i) => {
                  const cleanWord = word.toLowerCase().replace('¿', '').replace('?', '').replace('.', '');
                  const isHighlighted = ['entró', 'middle', 'resultado', 'final', 'log'].includes(cleanWord);
                  return (
                    <span key={i} className={isHighlighted ? 'text-cyan-400 font-black drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]' : 'opacity-80'}>
                      {word}{' '}
                    </span>
                  );
                })}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        <StatCard label={t.activeProcedures} value="1,284" icon={<Activity size={24} />} trend={{ value: '+12%', isUp: true }} color="blue" />
        <StatCard label={t.approvedAffiliations} value="856" icon={<FileCheck size={24} />} trend={{ value: '+5%', isUp: true }} color="green" />
        <StatCard label={t.discrepancies} value="14" icon={<AlertTriangle size={24} />} color="red" />
        <StatCard label={t.pymeClients} value="42" icon={<Users size={24} />} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* List Table with Glass Effects */}
        <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden relative">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
            <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">
              {t.latestRequests}
            </h3>
            <span className="text-[11px] glass-blue liquid-layer text-white px-6 py-2.5 rounded-full uppercase tracking-[0.2em] font-black shadow-2xl shadow-blue-500/40">
              {t.realTimeAudit}
            </span>
          </div>
          
          <div className="overflow-x-auto -mx-8 sm:mx-0">
            <div className="inline-block min-w-full align-middle px-8 sm:px-0">
              <table className="min-w-full text-left text-sm">
                <thead className="text-slate-400 dark:text-slate-500 font-bold border-b border-slate-50 dark:border-slate-800">
                  <tr>
                    <th className="pb-6 pr-4 uppercase tracking-widest text-[10px]">Cliente</th>
                    <th className="pb-6 pr-4 uppercase tracking-widest text-[10px]">Servicio</th>
                    <th className="pb-6 pr-4 uppercase tracking-widest text-[10px]">Fecha</th>
                    <th className="pb-6 uppercase tracking-widest text-[10px]">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {[
                    { name: 'Juan Perez', type: 'Pensión', date: '5m', status: lang === 'es' ? 'Proceso' : 'Process', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
                    { name: 'Empresa ABC', type: 'ARL', date: '12m', status: lang === 'es' ? 'Ok' : 'Approved', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
                    { name: 'Maria Lopez', type: 'EPS', date: '45m', status: lang === 'es' ? 'Proceso' : 'Process', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                      <td className="py-8 font-extrabold text-slate-700 dark:text-slate-200 pr-4 text-lg group-hover:text-blue-600 transition-colors">{row.name}</td>
                      <td className="py-8 text-slate-600 dark:text-slate-400 font-bold pr-4">{row.type}</td>
                      <td className="py-8 text-slate-500 dark:text-slate-500 pr-4">{row.date}</td>
                      <td className="py-8">
                        <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${row.color}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* AI Card with Spotlight and Liquid Glass */}
        <div 
          onMouseMove={handleAiMouseMove}
          onMouseEnter={() => setIsAiHovered(true)}
          onMouseLeave={() => setIsAiHovered(false)}
          className="glass-dark liquid-layer p-12 sm:p-16 rounded-[3.5rem] shadow-2xl flex flex-col items-center justify-center text-center group border border-white/10 relative overflow-hidden"
        >
            {/* Shining Cursor Effect */}
            <div 
              className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
              style={{
                opacity: isAiHovered ? 1 : 0,
                background: `radial-gradient(600px circle at ${aiCoords.x}px ${aiCoords.y}px, rgba(59, 130, 246, 0.15), transparent 80%)`
              }}
            />

            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[120px] pointer-events-none"></div>
            
            <div className="relative z-20 w-32 h-32 sm:w-40 sm:h-40 glass-blue liquid-layer rounded-full flex items-center justify-center text-white mb-12 shadow-[0_0_80px_rgba(37,99,235,0.5)] transition-transform duration-700 group-hover:scale-110">
                <ShieldAlert size={80} className="drop-shadow-lg" />
            </div>
            
            <div className="relative z-20">
              <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                {t.aiAnalysis}
              </h3>
              <p className="text-lg sm:text-2xl text-slate-400 mt-6 max-w-sm font-medium leading-relaxed opacity-90">
                  {t.processingDiscrepancies}
              </p>
              <button className="mt-14 w-full sm:w-auto bg-white text-slate-900 px-16 py-6 rounded-2xl font-black shadow-[0_20px_40px_rgba(255,255,255,0.15)] hover:scale-105 transition-all active:scale-95 text-sm sm:text-base uppercase tracking-[0.3em] border-2 border-transparent hover:border-blue-400">
                  {t.viewRiskReport}
              </button>
            </div>
        </div>
      </div>
    </div>
  );
};
