import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { DataService } from '../../services/data.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-register.component.html',
  styleUrl: './employee-register.component.scss',
})
export class EmployeeRegisterComponent {
  public employeeForm!: FormGroup;
  public empId: any = '';
  public isEdit: boolean = false;

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
        ],
      ],
      department: ['', [Validators.required]],
    });

    this.empId = this.activatedRoute.snapshot.params['id'];
    console.log('this.empId', this.empId);
    this.isEdit = this.empId ? true : false;
    console.log('this.isEdit', this.isEdit);
    if (this.empId) this.getEmployeeDetails(this.empId);
  }

  submitForm() {
    console.log('submitForm', this.employeeForm.value);
    if (this.employeeForm.valid) {
      this.dataService.createEmployee(this.employeeForm.value).subscribe(
        (res: any) => {
          if (res) {
            console.log('submitForm res', res);
            alert('New Employee is created successfully!');
            this.router.navigate(['/emp-list']);
          }
        },
        (err: any) => {
          console.log('submitForm err', err);
        }
      );
    }
  }

  getEmployeeDetails(id: any) {
    this.dataService.getEmployeeById(id).subscribe(
      (res: any) => {
        console.log('getEmployeeDetails res', res);
        if (res) {
          this.setEmployeeDetails(res.data);
        }
      },
      (err: any) => {
        console.log('getEmployeeDetails err', err);
      }
    );
  }

  setEmployeeDetails(data: any) {
    this.employeeForm.get('name')?.setValue(data.name);
    this.employeeForm.get('email')?.setValue(data.email);
    this.employeeForm.get('phone')?.setValue(data.phone);
    this.employeeForm.get('department')?.setValue(data.department);
  }

  updateEmployeeDetails() {
    this.dataService
      .updateEmployee(this.empId, this.employeeForm.value)
      .subscribe(
        (res: any) => {
          console.log('updateEmployeeDetails res', res);
          if (res) {
            alert('Employee details updated successfully!');
            this.router.navigate(['/emp-list']);
          }
        },
        (err: any) => {
          console.log('updateEmployeeDetails err', err);
        }
      );
  }
}
