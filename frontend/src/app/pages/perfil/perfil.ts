import { Component, computed, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../../services/api';
import { Storage } from '../../services/storage';

@Component({
  selector: 'app-perfil',
  imports: [RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil implements OnInit {
  readonly api = inject(Api);
  readonly storage = inject(Storage);
  private readonly router = inject(Router);

  readonly misRutasFavoritas = computed(() => {
    const ids = this.storage.rutasFavoritas();
    return this.api.rutas().filter((r) => ids.includes(r.id));
  });

  async ngOnInit(): Promise<void> {
    await this.api.cargarRutas();
  }

  cerrarSesion(): void {
    this.storage.cerrarSesionCookie();
    this.router.navigate(['/login']);
  }
}