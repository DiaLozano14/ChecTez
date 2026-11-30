import { AfterViewInit, Component, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';
import { Api } from '../../services/api';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements AfterViewInit, OnDestroy {
  readonly api = inject(Api);

  @ViewChild('graficaRutas') canvasRutas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('graficaIncidencias') canvasIncidencias!: ElementRef<HTMLCanvasElement>;
  @ViewChild('graficaServicio') canvasServicio!: ElementRef<HTMLCanvasElement>;

  private charts: Chart[] = [];

  async ngAfterViewInit(): Promise<void> {
    await Promise.all([
      this.api.cargarRutas(),
      this.api.cargarUnidades(),
      this.api.cargarIncidencias()
    ]);

    this.renderGraficaUnidadesPorRuta();
    this.renderGraficaIncidenciasPorTipo();
    this.renderGraficaEstadoUnidades();
  }

  private renderGraficaUnidadesPorRuta(): void {
    const rutas = this.api.rutas();
    const unidades = this.api.unidades();

    const etiquetas = rutas.map((r) => r.nombre);
    const conteo = rutas.map((r) => unidades.filter((u) => u.rutaId === r.id).length);

    this.charts.push(
      new Chart(this.canvasRutas.nativeElement, {
        type: 'bar',
        data: {
          labels: etiquetas,
          datasets: [{
            label: 'Unidades asignadas',
            data: conteo,
            backgroundColor: ['#2563eb', '#16a34a', '#dc2626', '#9333ea']
          }]
        },
        options: { responsive: true, scales: { y: { beginAtZero: true } } }
      })
    );
  }

  private renderGraficaIncidenciasPorTipo(): void {
    const tipos = ['Retraso', 'Trafico', 'Desvio', 'Falla'];
    const incidencias = this.api.incidencias();
    const conteo = tipos.map((t) => incidencias.filter((i) => i.tipo === t).length);

    this.charts.push(
      new Chart(this.canvasIncidencias.nativeElement, {
        type: 'doughnut',
        data: {
          labels: tipos,
          datasets: [{
            label: 'Reportes',
            data: conteo,
            backgroundColor: ['#f59e0b', '#ef4444', '#3b82f6', '#6b7280']
          }]
        },
        options: { responsive: true }
      })
    );
  }

  private renderGraficaEstadoUnidades(): void {
    const unidades = this.api.unidades();
    const enServicio = unidades.filter((u) => u.enServicio).length;
    const fueraServicio = unidades.length - enServicio;

    this.charts.push(
      new Chart(this.canvasServicio.nativeElement, {
        type: 'pie',
        data: {
          labels: ['En Servicio', 'Fuera de Servicio'],
          datasets: [{
            data: [enServicio, fueraServicio],
            backgroundColor: ['#16a34a', '#94a3b8']
          }]
        },
        options: { responsive: true }
      })
    );
  }

  ngOnDestroy(): void {
    this.charts.forEach((c) => c.destroy());
  }
}