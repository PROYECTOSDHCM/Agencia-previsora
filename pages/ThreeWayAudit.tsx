
import React from 'react';
import { MatchStatus, ThreeWayMatchRecord } from '../types';
import { CheckCircle2, AlertTriangle, AlertCircle, Search, ShieldAlert } from 'lucide-react';

const MOCK_DATA: ThreeWayMatchRecord[] = [
  { id: '1', empleado: 'Juan Camilo Torres', declarado: 250000, recibido: 250000, facturado: 250000, estado: MatchStatus.PERFECTO },
  { id: '2', empleado: 'Empresa Constructora X', declarado: 12500000, recibido: 12500000, facturado: 12800000, estado: MatchStatus.DISCREPANCIA },
  { id: '3', empleado: 'Marta Lucia Lopez', declarado: 450000, recibido: 420000, facturado: 450000, estado: MatchStatus.TOLERANCIA },
  { id: '4', empleado: 'Andres Felipe Arias', declarado: 890000, recibido: 0, facturado: 890000, estado: MatchStatus.RIESGO_ALTO },
];

export const ThreeWayAudit: React.FC = () => {
  const getStatusStyle = (status: MatchStatus) => {
    switch (status) {
      case MatchStatus.PERFECTO: return 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800';
      case MatchStatus.TOLERANCIA: return 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800';
      case MatchStatus.DISCREPANCIA: return 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800';
      case MatchStatus.RIESGO_ALTO: return 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800';
      default: return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700';
    }
  };

  const getStatusIcon = (status: MatchStatus) => {
    switch (status) {
      case MatchStatus.PERFECTO: return <CheckCircle2 size={14} />;
      case MatchStatus.RIESGO_ALTO: return <AlertCircle size={14} />;
      default: return <AlertTriangle size={14} />;
    }
  };

  return (
    <div className="space-y-12 pb-20">
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 px-2 sm:px-0">
        <div>
          <h2 className="text-3xl sm:text-6xl font-extrabold text-blue-600 dark:text-blue-500 leading-tight tracking-tight">
            Partido de 3 <br className="sm:hidden" /> Esquinas
          </h2>
          <p className="text-lg sm:text-2xl text-slate-500 dark:text-slate-400 font-medium mt-4">
            Auditoría de Integridad Financiera Pro.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
            <div className="relative flex-1">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={22} />
                <input 
                    type="text" 
                    placeholder="Filtrar por empleado o NIT..." 
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] pl-16 pr-8 py-5 text-sm font-bold focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition-all shadow-xl"
                />
            </div>
            <button className="bg-slate-900 dark:bg-slate-800 text-white px-10 py-5 rounded-[1.5rem] text-xs font-black uppercase tracking-[0.3em] hover:bg-slate-950 transition-all shadow-2xl active:scale-95 border border-white/5">
                Exportar
            </button>
        </div>
      </header>

      {/* Liquid Glass Banner */}
      <div className="glass-blue liquid-layer p-12 sm:p-20 rounded-[4rem] text-white flex flex-col lg:flex-row justify-between items-center gap-16 shadow-[0_40px_100px_-20px_rgba(37,99,235,0.5)] relative overflow-hidden group">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/20 rounded-full blur-[150px] group-hover:scale-125 transition-transform duration-1000 opacity-70"></div>
          <div className="flex flex-col sm:flex-row gap-10 items-center z-10">
            <div className="w-28 h-28 sm:w-36 sm:h-36 bg-white/30 rounded-[3rem] flex items-center justify-center backdrop-blur-3xl shadow-[0_20px_60px_rgba(255,255,255,0.2)] border border-white/50 transition-transform group-hover:rotate-12">
                <ShieldAlert size={64} className="drop-shadow-2xl" />
            </div>
            <div className="text-center sm:text-left">
                <h4 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">Match Inteligente</h4>
                <p className="text-blue-50/90 mt-5 font-bold text-xl uppercase tracking-widest">1,420 validaciones activas</p>
            </div>
          </div>
          <div className="flex gap-16 sm:gap-24 text-center z-10">
              <div className="group/stat">
                  <p className="text-blue-100/70 text-xs font-black uppercase tracking-[0.3em]">Perfecto</p>
                  <p className="text-6xl sm:text-8xl font-black mt-4 tracking-tighter group-hover/stat:scale-110 transition-transform">92.4%</p>
              </div>
              <div className="group/stat">
                  <p className="text-blue-100/70 text-xs font-black uppercase tracking-[0.3em]">Riesgo</p>
                  <p className="text-6xl sm:text-8xl font-black mt-4 tracking-tighter text-rose-300 group-hover/stat:scale-110 transition-transform">1.2%</p>
              </div>
          </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[4rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] border-b border-slate-50 dark:border-slate-800">
              <tr>
                <th className="px-12 py-10">Beneficiario / Empleado</th>
                <th className="px-12 py-10">Solicitado</th>
                <th className="px-12 py-10">Recibido</th>
                <th className="px-12 py-10">Facturado</th>
                <th className="px-12 py-10">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {MOCK_DATA.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all group">
                  <td className="px-12 py-10">
                    <p className="font-black text-slate-800 dark:text-slate-100 text-xl group-hover:text-blue-600 transition-colors">{item.empleado}</p>
                    <p className="text-xs text-slate-400 font-bold mt-2 uppercase tracking-widest">Ref: {item.id}00-XJ</p>
                  </td>
                  <td className="px-12 py-10 text-lg font-bold text-slate-600 dark:text-slate-400">
                    ${item.declarado.toLocaleString()}
                  </td>
                  <td className="px-12 py-10 text-lg font-bold text-slate-600 dark:text-slate-400">
                    <span className={item.recibido === 0 ? 'text-rose-500 font-black underline decoration-4 underline-offset-8' : ''}>
                      ${item.recibido.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-12 py-10 text-lg font-bold text-slate-600 dark:text-slate-400">
                    ${item.facturado.toLocaleString()}
                  </td>
                  <td className="px-12 py-10">
                    <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-2xl border text-[11px] font-black tracking-widest shadow-xl transition-all hover:scale-110 ${getStatusStyle(item.estado)}`}>
                      {getStatusIcon(item.estado)}
                      {item.estado}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
