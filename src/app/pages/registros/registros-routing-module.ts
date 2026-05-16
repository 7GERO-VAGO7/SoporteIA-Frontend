import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegistroAccesoComponent } from './registro-acceso/registro-acceso';

const routes: Routes = [
  { path: '', component: RegistroAccesoComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RegistrosRoutingModule { }