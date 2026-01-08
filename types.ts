
export enum MatchStatus {
  PERFECTO = 'MATCH PERFECTO',
  TOLERANCIA = 'MATCH CON TOLERANCIA',
  DISCREPANCIA = 'DISCREPANCIA',
  REQUIERE_REVISION = 'REQUIERE REVISIÓN',
  RIESGO_ALTO = 'RIESGO ALTO'
}

export interface ClientePersona {
  id: string;
  nombre: string;
  cedula: string;
  estado: 'Activo' | 'Inactivo' | 'En Proceso';
  tramites: number;
}

export interface ClientePyme {
  id: string;
  nombre: string;
  nit: string;
  sector: string;
  riesgosVencidos: number;
}

export interface ProductoPrevisional {
  id: string;
  nombre: string;
  tipo: 'EPS' | 'ARL' | 'Pensión' | 'Seguros';
}

export interface ThreeWayMatchRecord {
  id: string;
  empleado: string;
  declarado: number;
  recibido: number;
  facturado: number;
  estado: MatchStatus;
}

export interface AffiliationRow {
  id: string;
  nombre: string;
  cedula: string;
  servicio: string;
  salarioBase: number;
}
