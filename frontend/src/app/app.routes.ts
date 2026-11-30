import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { MapaVivo } from './pages/mapa-vivo/mapa-vivo';
import { Rutas } from './pages/rutas/rutas';
import { DetalleRuta } from './pages/detalle-ruta/detalle-ruta';
import { Incidencias } from './pages/incidencias/incidencias';
import { PanelChofer } from './pages/panel-chofer/panel-chofer';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Perfil } from './pages/perfil/perfil';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'mapa-vivo', component: MapaVivo },
  { path: 'rutas', component: Rutas },
  { path: 'detalle-ruta/:id', component: DetalleRuta },
  { path: 'detalle-ruta', component: DetalleRuta },
  { path: 'incidencias', component: Incidencias },
  { path: 'panel-chofer', component: PanelChofer },
  { path: 'dashboard', component: Dashboard },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'perfil', component: Perfil },
  { path: '**', redirectTo: 'inicio' }
];