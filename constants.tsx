
import React from 'react';
import { LayoutDashboard, Users, ShieldAlert, UserPlus, ClipboardCheck, Settings, LogOut } from 'lucide-react';

export const COLORS = {
  primary: '#3B82F6', // Azul: Acciones de integridad
  success: '#10B981', // Verde: Procesos exitosos
  danger: '#EF4444',  // Rojo: Alertas de riesgo
  bgLight: '#F9FAFB'
};

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Panel', icon: <LayoutDashboard size={20} /> },
  { id: 'tramites', label: 'Mis trámites (personas)', icon: <Users size={20} /> },
  { id: 'riesgos', label: 'Gestión de Riesgos (Pymes)', icon: <ShieldAlert size={20} /> },
  { id: 'afiliacion', label: 'Nueva Afiliación (masiva)', icon: <UserPlus size={20} /> },
  { id: 'auditoria', label: 'Partido de 3 vías en Auditoría', icon: <ClipboardCheck size={20} /> },
  { id: 'config', label: 'Configuración', icon: <Settings size={20} /> },
  { id: 'salir', label: 'Salir', icon: <LogOut size={20} /> },
];
