import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaUsuariosComponent } from './lista-usuarios/lista-usuarios';
import { CrearUsuarioComponent } from './crear-usuario/crear-usuario';
import { RolGuard } from '../../guards/rol-guard';

const routes: Routes = [
  {
    path: '',
    component: ListaUsuariosComponent,
    canActivate: [RolGuard],
    data: { roles: ['Administrador', 'JefeDepartamento'] }
  },
  {
    path: 'crear',
    component: CrearUsuarioComponent,
    canActivate: [RolGuard],
    data: { roles: ['Administrador'] }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsuariosRoutingModule { }