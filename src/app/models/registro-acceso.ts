export interface RegistroAcceso {
  id: string;
  usuarioId: string;
  nombreUsuario: string;
  departamento: string;
  fechaEntrada: string;
  fechaSalida?: string;
  accesoBloqueado: boolean;
  motivoBloqueado?: string;
  tipoRegistro: string;
  duracion?: string;
}

export interface BloquearAccesoDto {
  usuarioId: string;
  motivo: string;
}