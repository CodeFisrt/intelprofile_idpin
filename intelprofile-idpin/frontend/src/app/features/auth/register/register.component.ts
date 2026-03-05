import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

const USER_TYPES = [
  { value: 'CANDIDATE', label: 'Candidate' },
  { value: 'COMPANY', label: 'Company' },
  { value: 'BVA', label: 'BVA' },
  { value: 'RA', label: 'RA' },
];

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  error = '';
  success = '';
  loading = false;
  userTypes = USER_TYPES;
  form!: FormGroup;

  constructor(
    fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.form = fb.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      user_type: ['CANDIDATE' as const, Validators.required],
      first_name: [''],
      last_name: [''],
      phone: [''],
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.error = '';
    this.success = '';
    this.loading = true;
    const raw = this.form.getRawValue();
    this.auth
      .register({
        email: raw.email,
        password: raw.password,
        user_type: raw.user_type,
        first_name: raw.first_name || undefined,
        last_name: raw.last_name || undefined,
        phone: raw.phone || undefined,
      })
      .subscribe({
        next: (res: unknown) => {
          const r = res as { success?: boolean; error?: string };
          if (r?.success === true) {
            this.success = 'Registration successful. Pending admin approval.';
            setTimeout(() => this.router.navigate(['/login']), 2000);
          } else {
            this.error = (r as { error?: string }).error || 'Registration failed';
          }
          this.loading = false;
        },
        error: (err) => {
          this.error = err?.error?.error || 'Registration failed';
          this.loading = false;
        },
      });
  }
}
