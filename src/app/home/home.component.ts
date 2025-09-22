import { Component, OnInit } from '@angular/core';
import { MoviesService } from '../service/movies.service';
import { faChevronUp } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  faChevronUp = faChevronUp;
  popularMovies: string = 'Popular Movies';
  recommendedMovieTitle: string = 'Recommended Movies';
  latestSeriesTitle: string = 'Latest TV Series';

  movies: Record<string, any>[] = [];
  series: Record<string, any>[] = [];
  recommended: Record<string, any>[] = [];

  constructor(private movieService: MoviesService) {}

  ngOnInit(): void {
    this.movieService.getPopularMovies().subscribe((response) => {
      this.movies = response;
    });

    this.movieService.getPopularSeries().subscribe((response) => {
      this.series = response;
    });

    this.movieService.getRecommendedMovies().subscribe((response) => {
      this.recommended = response;
    });
  }
}
