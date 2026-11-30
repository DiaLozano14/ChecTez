import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  readonly api = inject(Api);
  private readonly router = inject(Router);

  readonly correo = signal<string>('');
  readonly password = signal<string>('');

  async iniciarSesion(event: Event): Promise<void> {
    event.preventDefault();
    const ok = await this.api.login(this.correo(), this.password());
    if (ok) {
      this.router.navigate(['/perfil']);
    }
  }

  llenarDemo(correo: string): void {
    this.correo.set(correo);
    this.password.set('123456');
  }
}