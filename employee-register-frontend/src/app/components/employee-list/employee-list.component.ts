import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { employee } from './../../types/employee';
import { Component } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss',
})
export class EmployeeListComponent {
  // public employeeList: employee[] = [];
  public employeeList: any = [];
  public empListSubscripton$: Observable<any> = of([]);
  public selectedId: any = '';

  constructor(
    private dataService: DataService,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // this.getEmployeeData();
    this.empListSubscripton$ = this.dataService.getEmployeesList();
    this.employeeList = this.activatedRoute.snapshot.data;
    console.log('ngOnInit this.employeeList', this.employeeList);
  }

  trackById(index: any, data: any) {
    return data._id;
  }

  getEmployeeData() {
    this.dataService.getEmployeesList().subscribe(
      (res: any) => {
        if (res) {
          this.employeeList = res.data;
          console.log('getEmployeeData this.employeeList', this.employeeList);
        }
      },
      (err: any) => {
        console.log('getEmployeeData err', err);
      }
    );
  }

  removeEmployee(id: any) {
    this.dataService.deleteEmployee(id).subscribe(
      (res: any) => {
        console.log('removeEmployee res', res);
        if (res) {
          document.getElementById('closeModalBtn')?.click();
          window.location.reload();
        }
      },
      (err: any) => {
        console.log('removeEmployee err', err);
      }
    );
  }
}
