import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistrosRoutingModule } from './registros-routing-module';
import { RegistroAccesoComponent } from './registro-acceso/registro-acceso';

@NgModule({
  declarations: [
    RegistroAccesoComponent
  ],
  imports: [
    CommonModule,
    RegistrosRoutingModule
  ]
})
export class RegistrosModule { }