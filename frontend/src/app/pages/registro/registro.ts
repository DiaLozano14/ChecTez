import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-registro',
  imports: [RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {
  readonly api = inject(Api);
  private readonly router = inject(Router);

  readonly nombre = signal<string>('');
  readonly correo = signal<string>('');
  readonly password = signal<string>('');
  readonly rol = signal<'pasajero' | 'chofer'>('pasajero');

  async registrarUsuario(event: Event): Promise<void> {
    event.preventDefault();
    const ok = await this.api.registrar(
      this.nombre(),
      this.correo(),
      this.password(),
      this.rol()
    );
    if (ok) {
      this.router.navigate(['/login']);
    }
  }
}