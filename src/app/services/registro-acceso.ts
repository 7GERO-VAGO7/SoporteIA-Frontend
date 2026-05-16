import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegistroAcceso, BloquearAccesoDto } from '../models/registro-acceso';

@Injectable({
  providedIn: 'root'
})
export class RegistroAccesoService {

  private apiUrl = 'http://localhost:5288/api/registros';

  constructor(private http: HttpClient) {}

  registrarEntrada(): Observable<RegistroAcceso> {
    return this.http.post<RegistroAcceso>(`${this.apiUrl}/entrada`, {});
  }

  registrarSalida(): Observable<RegistroAcceso> {
    return this.http.post<RegistroAcceso>(`${this.apiUrl}/salida`, {});
  }

  obtenerActivo(): Observable<RegistroAcceso | null> {
    return this.http.get<RegistroAcceso | null>(`${this.apiUrl}/activo`);
  }

  obtenerMisRegistros(): Observable<RegistroAcceso[]> {
    return this.http.get<RegistroAcceso[]>(`${this.apiUrl}/mis-registros`);
  }

  obtenerPorDepartamento(departamento: string): Observable<RegistroAcceso[]> {
    return this.http.get<RegistroAcceso[]>(`${this.apiUrl}/departamento/${departamento}`);
  }

  obtenerHoy(): Observable<RegistroAcceso[]> {
    return this.http.get<RegistroAcceso[]>(`${this.apiUrl}/hoy`);
  }

  verificarAcceso(): Observable<{ tieneAcceso: boolean }> {
    return this.http.get<{ tieneAcceso: boolean }>(`${this.apiUrl}/verificar-acceso`);
  }

  bloquearAcceso(dto: BloquearAccesoDto): Observable<RegistroAcceso> {
    return this.http.post<RegistroAcceso>(`${this.apiUrl}/bloquear`, dto);
  }
}