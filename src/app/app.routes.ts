import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Information } from './pages/information/information';

export const routes: Routes = [
  {path: '', component: Home, title: 'BenRidas Fitness — Bodybuilding, progression & quotidien'},
  {path: 'mentions-legales', component: Information, data: {page: 'mentions'}, title: 'Informations légales — BenRidas Fitness'},
  {path: 'confidentialite', component: Information, data: {page: 'privacy'}, title: 'Confidentialité — BenRidas Fitness'},
  {path: '404', component: Information, data: {page: '404'}, title: 'Page introuvable — BenRidas Fitness'},
  {path: '**', component: Information, data: {page: '404'}, title: 'Page introuvable — BenRidas Fitness'}
];
