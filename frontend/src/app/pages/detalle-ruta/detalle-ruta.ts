import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api } from '../../services/api';
import { Storage } from '../../services/storage';

@Component({
  selector: 'app-detalle-ruta',
  imports: [RouterLink],
  templateUrl: './detalle-ruta.html',
  styleUrl: './detalle-ruta.css'
})
export class DetalleRuta implements OnInit {
  readonly api = inject(Api);
  readonly storage = inject(Storage);
  private readonly route = inject(ActivatedRoute);

  readonly rutaId = signal<number>(1);

  readonly rutaActual = computed(() =>
    this.api.rutas().find((r) => r.id === this.rutaId())
  );

  readonly unidadesDeRuta = computed(() =>
    this.api.unidades().filter((u) => u.rutaId === this.rutaId())
  );

  async ngOnInit(): Promise<void> {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      if (id > 0) this.rutaId.set(id);
    });

    await Promise.all([
      this.api.cargarRutas(),
      this.api.cargarUnidades()
    ]);
  }
}