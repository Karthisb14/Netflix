import { Component } from '@angular/core';
import { MoviesService } from '../service/movies.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.css'],
})
export class MoviesComponent {
  movies: Record<string, any>[] = [];
  title: string = '';
  constructor(private movieService: MoviesService, private router: Router) {}

  ngOnInit(): void {
    if (this.router.url.includes('movie')) {
      this.movieService.getPopularMovies().subscribe((response) => {
        this.title = 'Popular Movies';
        this.movies = response;
      });
    }

    if (this.router.url.includes('recommended')) {
      this.movieService.getRecommendedMovies().subscribe((response) => {
        this.title = 'Recommended Series';
        this.movies = response;
      });
    }

    if (this.router.url.includes('latest')) {
      this.movieService.getPopularSeries().subscribe((response) => {
        this.title = 'Latest TV Series';
        this.movies = response;
      });
    }
  }
}
