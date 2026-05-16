import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth';
import { RegistroAccesoService } from '../../../services/registro-acceso';
import { RegistroAcceso } from '../../../models/registro-acceso';
import { LoginResponse } from '../../../models/login-response';

@Component({
  selector: 'app-registro-acceso',
  standalone: false,
  templateUrl: './registro-acceso.html',
  styleUrls: ['./registro-acceso.scss']
})
export class RegistroAccesoComponent implements OnInit {

  usuario: LoginResponse | null = null;
  registroActivo: RegistroAcceso | null = null;
  misRegistros: RegistroAcceso[] = [];
  tieneAcceso: boolean = false;
  cargando: boolean = false;
  mensaje: string = '';
  error: string = '';

  constructor(
    private authService: AuthService,
    private registroService: RegistroAccesoService
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando = true;

    this.registroService.verificarAcceso().subscribe({
      next: (res) => this.tieneAcceso = res.tieneAcceso,
      error: () => this.tieneAcceso = false
    });

    this.registroService.obtenerActivo().subscribe({
      next: (registro) => {
        this.registroActivo = registro;
        this.cargando = false;
      },
      error: () => this.cargando = false
    });

    this.registroService.obtenerMisRegistros().subscribe({
      next: (registros) => this.misRegistros = registros,
      error: () => {}
    });
  }

  registrarEntrada(): void {
    this.cargando = true;
    this.error = '';
    this.registroService.registrarEntrada().subscribe({
      next: (registro) => {
        this.registroActivo = registro;
        this.mensaje = '✅ Entrada registrada correctamente';
        this.cargando = false;
        this.cargarDatos();
      },
      error: (err) => {
        this.error = err.error?.error || 'Error al registrar entrada';
        this.cargando = false;
      }
    });
  }

  registrarSalida(): void {
    this.cargando = true;
    this.error = '';
    this.registroService.registrarSalida().subscribe({
      next: () => {
        this.registroActivo = null;
        this.mensaje = '✅ Salida registrada correctamente';
        this.cargando = false;
        this.cargarDatos();
      },
      error: (err) => {
        this.error = err.error?.error || 'Error al registrar salida';
        this.cargando = false;
      }
    });
  }
}