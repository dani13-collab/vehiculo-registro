import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
  path: '',
  redirectTo: 'registro-vehiculo',
  pathMatch: 'full',
}
,
  {
  path: 'registro-vehiculo',
  loadComponent: () => import('./registro-vehiculo/registro-vehiculo.page').then(m => m.RegistroVehiculoPage)
}
,
];
