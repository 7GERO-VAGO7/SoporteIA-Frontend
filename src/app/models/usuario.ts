export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  departamento: string;
  rol: string;
  horarioInicio: string;
  horarioFin: string;
  diasHabiles: string[];
  activo: boolean;
  creadoEn: string;
}