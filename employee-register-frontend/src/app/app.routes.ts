import { LoginComponent } from './components/login/login.component';
import { RegistrationComponent } from './components/registration/registration.component';
import { EmployeeRegisterComponent } from './components/employee-register/employee-register.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { HomeComponent } from './components/home/home.component';
import { Routes } from '@angular/router';
import { employeeResolver } from './guards/employee.resolver';
import { authorizorGuard } from './guards/authorizor.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    loadComponent: () => {
      return import(`../app/components/home/home.component`).then(
        (comp) => comp.HomeComponent
      );
    },
    canActivate: [authorizorGuard],
  },
  {
    path: 'emp-list',
    loadComponent: () => {
      return import(
        `../app/components/employee-list/employee-list.component`
      ).then((comp) => comp.EmployeeListComponent);
    },
    resolve: { data: employeeResolver },
    canActivate: [authorizorGuard],
  },
  {
    path: 'emp-register',
    loadComponent: () => {
      return import(
        `../app/components/employee-register/employee-register.component`
      ).then((comp) => comp.EmployeeRegisterComponent);
    },
    canActivate: [authorizorGuard],
  },
  {
    path: 'emp-register/:id',
    loadComponent: () => {
      return import(
        `../app/components/employee-register/employee-register.component`
      ).then((comp) => comp.EmployeeRegisterComponent);
    },
    canActivate: [authorizorGuard],
  },
  {
    path: 'register',
    loadComponent: () => {
      return import(
        `../app/components/registration/registration.component`
      ).then((comp) => comp.RegistrationComponent);
    },
  },
  {
    path: 'login',
    loadComponent: () => {
      return import(`../app/components/login/login.component`).then(
        (comp) => comp.LoginComponent
      );
    },
  },
];
