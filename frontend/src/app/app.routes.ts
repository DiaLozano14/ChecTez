
import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { MapaVivo } from './pages/mapa-vivo/mapa-vivo';
import { Rutas } from './pages/rutas/rutas';
import { DetalleRuta } from './pages/detalle-ruta/detalle-ruta';
import { PanelChofer } from './pages/panel-chofer/panel-chofer';
import { Incidencias } from './pages/incidencias/incidencias';
import { Dashboard } from './pages/dashboard/dashboard';
import { Perfil } from './pages/perfil/perfil';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'mapa-vivo', component: MapaVivo },
  { path: 'rutas', component: Rutas },
  { path: 'rutas/:id', component: DetalleRuta },
  { path: 'panel-chofer', component: PanelChofer },
  { path: 'incidencias', component: Incidencias },
  { path: 'dashboard', component: Dashboard },
  { path: 'perfil', component: Perfil },
  { path: '**', redirectTo: 'inicio' }
];