import { Routes } from '@angular/router';
import { List } from './views/list/list';
import { AboutUs } from './views/about-us/about-us';
import { PageNotFound } from './views/page-not-found/page-not-found';
import { Login } from './views/login/login';

export const routes: Routes = [
  { path: 'list', component: List },
  { path: 'us', component: AboutUs },
  { path: 'login', component: Login },
  { path: '', redirectTo: '/list', pathMatch: 'full' },
  { path: '**', component: PageNotFound },
];
