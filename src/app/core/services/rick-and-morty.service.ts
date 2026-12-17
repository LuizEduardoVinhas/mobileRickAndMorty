import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, Character, Episode } from '../models/rick-and-morty.models';

@Injectable({ providedIn: 'root' })
export class RickAndMortyService {
  private readonly apiUrl = 'https://rickandmortyapi.com/api';

  constructor(private http: HttpClient) {}

  getCharacters(
    page: number,
    filters: { name?: string; status?: string; species?: string; gender?: string } = {}
  ): Observable<ApiResponse<Character>> {
    let params = new HttpParams().set('page', page);
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params = params.set(key, value);
    });
    return this.http.get<ApiResponse<Character>>(`${this.apiUrl}/character`, { params });
  }

  getEpisodes(
    page: number,
    filters: { name?: string; episode?: string } = {}
  ): Observable<ApiResponse<Episode>> {
    let params = new HttpParams().set('page', page);
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params = params.set(key, value);
    });
    return this.http.get<ApiResponse<Episode>>(`${this.apiUrl}/episode`, { params });
  }
}
