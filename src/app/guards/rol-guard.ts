import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({
  providedIn: 'root'
})
export class RolGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const rolesPermitidos = route.data['roles'] as string[];
    const rolUsuario = this.authService.getRol();

    if (rolUsuario && rolesPermitidos.includes(rolUsuario)) {
      return true;
    }

    this.router.navigate(['/dashboard']);
    return false;
  }
}