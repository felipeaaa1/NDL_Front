import { Routes } from '@angular/router';
import { Home } from './features/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    pathMatch: 'full',
    title: 'Início',
  },
  {
    path: 'metodo',
    loadComponent: () => import('./features/method/method').then(m => m.Method),
    title: 'Método',
  },
  {
    path: 'loja',
    loadComponent: () => import('./features/shop/shop').then(m => m.Shop),
    title: 'Loja',
  },
  {
    path: 'contatos',
    loadComponent: () => import('./features/contacts/contacts').then(m => m.Contacts),
    title: 'Contatos',
  },
  {
    path: 'consultas',
    loadComponent: () =>
      import('./features/appointments/appointments').then(m => m.Appointments),
    title: 'Consultas',
  },
  {
    path: 'servicos',
    loadComponent: () => import('./features/services/services').then(m => m.Services),
    title: 'Serviços',
  },
  {
    path: 'sobre',
    loadComponent: () => import('./features/about/about').then(m => m.About),
    title: 'Sobre',
  },
  {
    path: 'formacao',
    loadComponent: () => import('./features/training/training').then(m => m.Training),
    title: 'Formação',
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found').then(m => m.NotFound),
    title: 'Página não encontrada',
  },
];