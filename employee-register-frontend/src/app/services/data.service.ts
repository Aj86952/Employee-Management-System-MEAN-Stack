import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroments/enviroment';
import { employee } from '../types/employee';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private http: HttpClient) {}

  getEmployeesList(): Observable<any> {
    return this.http.get<employee>(enviroment.baseUrl + '/employee');
  }

  createEmployee(data: employee) {
    return this.http.post(enviroment.baseUrl + '/employee', data);
  }

  getEmployeeById(id: any) {
    return this.http.get(enviroment.baseUrl + `/employee/${id}`);
  }

  updateEmployee(id: any, data: employee) {
    return this.http.put(enviroment.baseUrl + `/employee/${id}`, data);
  }

  deleteEmployee(id: any) {
    return this.http.delete(enviroment.baseUrl + `/employee/${id}`);
  }
}
