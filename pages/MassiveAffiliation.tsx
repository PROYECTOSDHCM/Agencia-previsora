
import React, { useState } from 'react';
import { Plus, Trash2, Send, Building2, Users } from 'lucide-react';
import { AffiliationRow } from '../types';

export const MassiveAffiliation: React.FC = () => {
  const [header, setHeader] = useState({
    empresa_id: '',
    nit: '',
    sector_id: '',
    plan_id: '',
  });

  const [items, setItems] = useState<AffiliationRow[]>([
    { id: '1', nombre: '', cedula: '', servicio: 'ARL', salarioBase: 0 }
  ]);

  const addItem = () => {
    setItems([...items, { id: Date.now().toString(), nombre: '', cedula: '', servicio: 'ARL', salarioBase: 0 }]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof AffiliationRow, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleSubmit = () => {
    const payload = { header, items };
    console.log('ENVIANDO PAYLOAD PARA VALIDACIÓN DE RIESGOS:', JSON.stringify(payload, null, 2));
    alert('Payload enviado a consola. Revisa la terminal del desarrollador.');
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Nueva Afiliación Masiva</h2>
          <p className="text-slate-500">Patrón Maestro-Detalle para gestión corporativa.</p>
        </div>
        <button 
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
        >
          <Send size={18} />
          Enviar a Validación de Riesgos
        </button>
      </header>

      {/* CABECERA (MAESTRO) */}
      <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-6 text-blue-600">
            <Building2 size={20} />
            <h3 className="text-lg font-bold">Datos de la Empresa</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre Empresa</label>
            <input 
              type="text" 
              className="w-full border border-slate-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              placeholder="Ej. Inversiones Beta"
              onChange={(e) => setHeader({...header, empresa_id: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NIT</label>
            <input 
              type="text" 
              className="w-full border border-slate-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="900.123.456-1"
              onChange={(e) => setHeader({...header, nit: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sector</label>
            <select className="w-full border border-slate-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white">
              <option value="1">Construcción (Riesgo 5)</option>
              <option value="2">Administrativo (Riesgo 1)</option>
              <option value="3">Industrial (Riesgo 3)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Plan Previsional</label>
            <select className="w-full border border-slate-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white">
              <option value="p1">Plan Oro Plus</option>
              <option value="p2">Plan PYME Estándar</option>
            </select>
          </div>
        </div>
      </section>

      {/* DETALLE (DYNAMIC GRID) */}
      <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3 text-blue-600">
                <Users size={20} />
                <h3 className="text-lg font-bold">Detalle de Empleados</h3>
            </div>
            <button 
              onClick={addItem}
              className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-all"
            >
              <Plus size={16} />
              Agregar empleado
            </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-50">
              <tr>
                <th className="pb-4 pr-4">Nombre Completo</th>
                <th className="pb-4 pr-4">Cédula</th>
                <th className="pb-4 pr-4">Servicio</th>
                <th className="pb-4 pr-4">Salario Base</th>
                <th className="pb-4 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="py-4 pr-4">
                    <input 
                      type="text" 
                      className="w-full border border-slate-100 bg-slate-50 rounded px-3 py-1.5 text-sm"
                      value={item.nombre}
                      onChange={(e) => updateItem(item.id, 'nombre', e.target.value)}
                    />
                  </td>
                  <td className="py-4 pr-4">
                    <input 
                      type="text" 
                      className="w-full border border-slate-100 bg-slate-50 rounded px-3 py-1.5 text-sm"
                      value={item.cedula}
                      onChange={(e) => updateItem(item.id, 'cedula', e.target.value)}
                    />
                  </td>
                  <td className="py-4 pr-4">
                    <select 
                      className="w-full border border-slate-100 bg-slate-50 rounded px-3 py-1.5 text-sm"
                      value={item.servicio}
                      onChange={(e) => updateItem(item.id, 'servicio', e.target.value)}
                    >
                      <option>EPS</option>
                      <option>ARL</option>
                      <option>Pensión</option>
                      <option>Seguro de Vida</option>
                    </select>
                  </td>
                  <td className="py-4 pr-4">
                    <input 
                      type="number" 
                      className="w-full border border-slate-100 bg-slate-50 rounded px-3 py-1.5 text-sm"
                      value={item.salarioBase}
                      onChange={(e) => updateItem(item.id, 'salarioBase', Number(e.target.value))}
                    />
                  </td>
                  <td className="py-4 text-right">
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-slate-300 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
