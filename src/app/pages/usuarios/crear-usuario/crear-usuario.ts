import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../../services/usuario';

@Component({
  selector: 'app-crear-usuario',
  standalone: false,
  templateUrl: './crear-usuario.html',
  styleUrls: ['./crear-usuario.scss']
})
export class CrearUsuarioComponent {

  usuarioForm: FormGroup;
  error: string = '';
  cargando: boolean = false;

  roles = ['Administrador', 'JefeDepartamento', 'Agente'];
  departamentos = ['TI', 'RRHH', 'Contabilidad', 'Ventas', 'Soporte', 'Gerencia'];
  dias = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo'];

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private router: Router
  ) {
    this.usuarioForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      departamento: ['', Validators.required],
      rol: ['Agente', Validators.required],
      horarioInicio: ['08:00:00', Validators.required],
      horarioFin: ['17:00:00', Validators.required],
      diasHabiles: [['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes']]
    });
  }

  onSubmit(): void {
    if (this.usuarioForm.invalid) return;
    this.cargando = true;
    this.error = '';

    this.usuarioService.crear(this.usuarioForm.value).subscribe({
      next: () => {
        this.cargando = false;
        this.router.navigate(['/usuarios']);
      },
      error: () => {
        this.cargando = false;
        this.error = 'Error al crear usuario. Verifica los datos.';
      }
    });
  }

  toggleDia(dia: string): void {
    const dias = this.usuarioForm.get('diasHabiles')?.value as string[];
    const index = dias.indexOf(dia);
    if (index > -1) {
      dias.splice(index, 1);
    } else {
      dias.push(dia);
    }
    this.usuarioForm.patchValue({ diasHabiles: dias });
  }

  diaSeleccionado(dia: string): boolean {
    return (this.usuarioForm.get('diasHabiles')?.value as string[]).includes(dia);
  }

  volver(): void {
    this.router.navigate(['/usuarios']);
  }
}