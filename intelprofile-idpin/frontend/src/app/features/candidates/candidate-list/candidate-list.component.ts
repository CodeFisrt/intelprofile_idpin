import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ApiService } from '../../../core/services/api.service';

interface CandidateSummary {
  id: string;
  candidate_number: string;
  first_name: string;
  last_name: string;
  registration_status?: string;
}

@Component({
  selector: 'app-candidate-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './candidate-list.component.html',
  styleUrl: './candidate-list.component.scss',
})
export class CandidateListComponent {
  candidates: CandidateSummary[] = [];
  loading = true;
  searchNumber = '';
  error = '';

  constructor(
    private http: HttpClient,
    private api: ApiService
  ) {}

  searchByNumber() {
    if (!this.searchNumber.trim()) return;
    this.loading = true;
    this.error = '';
    this.http
      .get<{ success: boolean; data?: { candidate: CandidateSummary } }>(
        `${this.api.base}/candidates/by-number/${encodeURIComponent(this.searchNumber.trim())}`
      )
      .subscribe({
        next: (res) => {
          if (res.success && res.data?.candidate) {
            this.candidates = [res.data.candidate];
          } else {
            this.candidates = [];
            this.error = 'Candidate not found';
          }
          this.loading = false;
        },
        error: (err) => {
          this.error = err?.error?.error || 'Not found';
          this.candidates = [];
          this.loading = false;
        },
      });
  }
}
