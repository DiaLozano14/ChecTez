import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Storage } from './services/storage';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly storage = inject(Storage);
  private readonly router = inject(Router);

  readonly menuAbierto = signal<boolean>(false);

  toggleMenu(): void {
    this.menuAbierto.update((estado) => !estado);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }

  cerrarSesion(): void {
    this.storage.cerrarSesionCookie();
    this.cerrarMenu();
    this.router.navigate(['/login']);
  }
}