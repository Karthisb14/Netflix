import { Routes } from '@angular/router';
import { MoviesComponent } from './movies/movies.component';
import { AppLayoutComponent } from './layouts/app-layout/app-layout.component';
import { HomeComponent } from 'src/app/home/home.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';

export const routes: Routes = [
  {
    path: '',
    component: RegisterComponent,
    title: 'Netflix India – Watch TV Shows Online, Watch Movies Online',
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'login',
    children: [
      {
        path: 'home',
        component: AppLayoutComponent,
        title: 'Home',
        children: [
          {
            path: 'home',
            component: HomeComponent,
          },
        ],
      },
    ],
  },
  {
    path: 'home',
    component: AppLayoutComponent,
    title: 'Home',
    children: [
      {
        path: '',
        component: HomeComponent,
      },
    ],
  },
  {
    path: 'movie',
    component: MoviesComponent,
    title: 'movie',
  },
  {
    path: 'latest',
    component: MoviesComponent,
  },
  {
    path: 'recommended',
    component: MoviesComponent,
  },
];
