import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth';
import { LoginResponse } from '../../../models/login-response';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {

  usuario: LoginResponse | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();
  }

  irUsuarios(): void {
    this.router.navigate(['/usuarios']);
  }

  irRegistros(): void {
    this.router.navigate(['/registros']);
  }

  irRegistrosDepartamento(): void {
    this.router.navigate(['/registros/departamento']);
  }

  irPanelAgente(): void {
    this.router.navigate(['/registros/agente']);
  }

  logout(): void {
    this.authService.logout();
  }

  esAdmin(): boolean {
    return this.authService.isAdmin();
  }

  esJefe(): boolean {
    return this.authService.isJefe();
  }

  esAgente(): boolean {
    return this.authService.getRol() === 'Agente';
  }
}