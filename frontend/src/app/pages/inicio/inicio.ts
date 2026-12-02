import { Component, computed, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../../services/api';
import { Socket } from '../../services/socket';
import { Storage } from '../../services/storage';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio implements OnInit {
  readonly api = inject(Api);
  readonly socket = inject(Socket);
  readonly storage = inject(Storage);

  readonly rutasFavoritasDetalle = computed(() => {
    const ids = this.storage.rutasFavoritas();
    return this.api.rutas().filter((r) => ids.includes(r.id));
  });

  async ngOnInit(): Promise<void> {
    this.socket.iniciar();
    await Promise.all([
      this.api.cargarRutas(),
      this.api.cargarUnidades(),
      this.api.cargarIncidencias()
    ]);
  }
}