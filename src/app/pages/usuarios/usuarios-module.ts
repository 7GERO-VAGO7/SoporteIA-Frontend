import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { UsuariosRoutingModule } from './usuarios-routing-module';
import { ListaUsuariosComponent } from './lista-usuarios/lista-usuarios';
import { CrearUsuarioComponent } from './crear-usuario/crear-usuario';

@NgModule({
  declarations: [
    ListaUsuariosComponent,
    CrearUsuarioComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UsuariosRoutingModule
  ]
})
export class UsuariosModule { }