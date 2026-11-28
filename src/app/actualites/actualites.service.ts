import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../core/api';

export interface Actualite {
  id: number; titre: string; date: string; resume: string;
}

@Injectable({ providedIn: 'root' })
export class ActualitesService {
  private readonly http = inject(HttpClient);
  lister(): Observable<Actualite[]> {
    return this.http.get<Actualite[]>(`${API_URL}/actualites`);
  }
}