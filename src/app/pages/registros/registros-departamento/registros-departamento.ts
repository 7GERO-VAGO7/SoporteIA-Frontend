import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth';
import { RegistroAccesoService } from '../../../services/registro-acceso';
import { RegistroAcceso, BloquearAccesoDto } from '../../../models/registro-acceso';
import { LoginResponse } from '../../../models/login-response';

@Component({
  selector: 'app-registros-departamento',
  standalone: false,
  templateUrl: './registros-departamento.html',
  styleUrls: ['./registros-departamento.scss']
})
export class RegistrosDepartamentoComponent implements OnInit {

  usuario: LoginResponse | null = null;
  registros: RegistroAcceso[] = [];
  cargando: boolean = false;
  error: string = '';
  mensaje: string = '';
  motivoBloqueo: string = '';
  today = new Date();

  constructor(
    private authService: AuthService,
    private registroService: RegistroAccesoService
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();
    this.cargarRegistros();
  }

  cargarRegistros(): void {
    this.cargando = true;
    this.registroService.obtenerHoy().subscribe({
      next: (registros) => {
        this.registros = registros;
        this.cargando = false;
      },
      error: () => {
        this.error = 'Error al cargar registros';
        this.cargando = false;
      }
    });
  }

  bloquearUsuario(usuarioId: string): void {
    if (!this.motivoBloqueo) {
      this.error = 'Debe ingresar un motivo de bloqueo';
      return;
    }

    const dto: BloquearAccesoDto = {
      usuarioId,
      motivo: this.motivoBloqueo
    };

    this.registroService.bloquearAcceso(dto).subscribe({
      next: () => {
        this.mensaje = ' Usuario bloqueado correctamente';
        this.motivoBloqueo = '';
        this.cargarRegistros();
      },
      error: () => {
        this.error = 'Error al bloquear usuario';
      }
    });
  }

  esAdmin(): boolean {
    return this.authService.isAdmin();
  }
}