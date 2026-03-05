import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  error = '';
  loading = false;
  form!: FormGroup;

  constructor(
    fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.form = fb.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.error = '';
    this.loading = true;
    this.auth.login(this.form.getRawValue().email, this.form.getRawValue().password).subscribe({
      next: (res: unknown) => {
        const r = res as { success?: boolean; error?: string };
        if (r?.success !== false && !(r as { error?: string }).error) {
          this.router.navigate(['/dashboard']);
        } else {
          this.error = (r as { error?: string }).error || 'Login failed';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.error || 'Login failed';
        this.loading = false;
      },
    });
  }
}
