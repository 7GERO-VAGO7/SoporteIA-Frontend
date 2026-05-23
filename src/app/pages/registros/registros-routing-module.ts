import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegistroAccesoComponent } from './registro-acceso/registro-acceso';
import { RegistrosDepartamentoComponent } from './registros-departamento/registros-departamento';
import { PanelAgenteComponent } from './panel-agente/panel-agente';
import { RolGuard } from '../../guards/rol-guard';

const routes: Routes = [
  { path: '', component: RegistroAccesoComponent },
  {
    path: 'departamento',
    component: RegistrosDepartamentoComponent,
    canActivate: [RolGuard],
    data: { roles: ['Administrador', 'JefeDepartamento'] }
  },
  {
    path: 'agente',
    component: PanelAgenteComponent,
    canActivate: [RolGuard],
    data: { roles: ['Administrador', 'Agente'] }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RegistrosRoutingModule { }