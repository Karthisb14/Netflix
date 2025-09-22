import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  constructor(private http: HttpClient) {}

  getPopularMovies() {
    const item = this.http.get<any[]>('http://localhost:3000/movies');
    return item;
  }

  getPopularSeries() {
    return this.http.get<any[]>('http://localhost:3001/recommended');
  }

  getRecommendedMovies() {
    return this.http.get<any[]>('http://localhost:3002/series');
  }
}
