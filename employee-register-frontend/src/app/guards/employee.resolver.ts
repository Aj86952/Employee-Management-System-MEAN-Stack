import { ResolveFn } from '@angular/router';
import { DataService } from '../services/data.service';
import { inject } from '@angular/core';

export const employeeResolver: ResolveFn<boolean> = (route, state) => {
  const dataService = inject(DataService);
  return dataService.getEmployeesList();
};
