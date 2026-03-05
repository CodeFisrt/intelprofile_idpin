import { Injectable } from '@angular/core';

export const API_BASE = '/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  base = API_BASE;
}
