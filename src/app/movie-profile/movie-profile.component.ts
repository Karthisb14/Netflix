import { Component } from '@angular/core';
import { faPlay, faPlus } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-movie-profile',
  templateUrl: './movie-profile.component.html',
  styleUrls: ['./movie-profile.component.css'],
})
export class MovieProfileComponent {
  content: string =
    'In 1980s Indiana, a group of young friends witness supernatural forces and secret government exploits. As they search for answers, the children unravel a series of extraordinary mysteries.';
  showMore: boolean = false;
  faPlay = faPlay;
  faPlus = faPlus;

  toggleReadMore() {
    this.showMore = !this.showMore;
  }
}
