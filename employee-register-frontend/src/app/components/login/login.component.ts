import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  public loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(12),
        ],
      ],
    });
  }

  login() {
    if (this.loginForm.valid) {
      this.authService
        .userLogin(this.loginForm.value)
        .then((res: any) => {
          console.log('login res', res);
          if (res) {
            localStorage.setItem('accessToken', res.data.token);
            this.authService.isAdmin = res.data.user.isAdmin;
            this.router.navigate(['/home']);
            console.log("this.authService.isAdmin", this.authService.isAdmin);
            
          }
        })
        .catch((err: any) => {
          console.log('login err', err);
          alert(err.error.message);
        });
    }
  }
}
