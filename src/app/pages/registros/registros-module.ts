import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegistrosRoutingModule } from './registros-routing-module';
import { RegistroAccesoComponent } from './registro-acceso/registro-acceso';
import { RegistrosDepartamentoComponent } from './registros-departamento/registros-departamento';
import { PanelAgenteComponent } from './panel-agente/panel-agente';

@NgModule({
  declarations: [
    RegistroAccesoComponent,
    RegistrosDepartamentoComponent,
    PanelAgenteComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RegistrosRoutingModule
  ]
})
export class RegistrosModule {}