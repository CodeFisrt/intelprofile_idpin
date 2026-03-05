import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../../core/services/api.service';

interface CandidateProfile {
  id: string;
  candidate_number: string;
  first_name: string;
  last_name: string;
  phone?: string;
  date_of_birth?: string;
  address?: string;
  reference_name?: string;
  reference_contact?: string;
  registration_status?: string;
  QrCode?: { file_path?: string };
  CandidateEducations?: unknown[];
  CandidateExperiences?: unknown[];
  CandidateVerifications?: unknown[];
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent {
  profile: CandidateProfile | null = null;
  loading = true;
  error = '';

  constructor(
    private http: HttpClient,
    private api: ApiService
  ) {
    this.loadProfile();
  }

  loadProfile() {
    this.loading = true;
    this.error = '';
    this.http.get<{ success: boolean; data?: { candidate: CandidateProfile } }>(`${this.api.base}/candidates/me`).subscribe({
      next: (res) => {
        if (res.success && res.data?.candidate) {
          this.profile = res.data.candidate;
        } else {
          this.profile = null;
          this.error = 'No candidate profile found. Register as candidate first.';
        }
        this.loading = false;
      },
      error: (err) => {
        this.profile = null;
        this.error = err?.error?.error || 'Failed to load profile';
        this.loading = false;
      },
    });
  }
}
