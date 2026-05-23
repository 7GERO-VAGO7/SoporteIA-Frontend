import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth';
import { UsuarioService } from '../../../services/usuario';
import { RegistroAccesoService } from '../../../services/registro-acceso';
import { Usuario } from '../../../models/usuario';
import { BloquearAccesoDto } from '../../../models/registro-acceso';

@Component({
  selector: 'app-panel-agente',
  standalone: false,
  templateUrl: './panel-agente.html',
  styleUrls: ['./panel-agente.scss']
})
export class PanelAgenteComponent implements OnInit {

  usuarios: Usuario[] = [];
  cargando: boolean = false;
  error: string = '';
  mensaje: string = '';
  motivoBloqueo: { [key: string]: string } = {};

  constructor(
    private authService: AuthService,
    private usuarioService: UsuarioService,
    private registroService: RegistroAccesoService
  ) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.cargando = true;
    this.usuarioService.obtenerTodos().subscribe({
      next: (usuarios) => {
        this.usuarios = usuarios;
        this.cargando = false;
      },
      error: () => {
        this.error = 'Error al cargar usuarios';
        this.cargando = false;
      }
    });
  }

  bloquearUsuario(usuarioId: string): void {
    const motivo = this.motivoBloqueo[usuarioId];
    if (!motivo) {
      this.error = 'Debe ingresar un motivo de bloqueo';
      return;
    }

    const dto: BloquearAccesoDto = { usuarioId, motivo };

    this.registroService.bloquearAcceso(dto).subscribe({
      next: () => {
        this.mensaje = ' Usuario bloqueado correctamente';
        this.motivoBloqueo[usuarioId] = '';
        this.error = '';
      },
      error: () => {
        this.error = 'Error al bloquear usuario';
      }
    });
  }

  getRolColor(rol: string): string {
    switch(rol) {
      case 'Administrador': return 'rol-admin';
      case 'JefeDepartamento': return 'rol-jefe';
      case 'Agente': return 'rol-agente';
      default: return 'rol-empleado';
    }
  }
}