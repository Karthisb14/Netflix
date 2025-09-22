import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { faChevronRight, faChevronUp } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-movies-section',
  templateUrl: './movies-section.component.html',
  styleUrls: ['./movies-section.component.css'],
})
export class MoviesSectionComponent {
  private router = inject(Router);
  faChevronRight = faChevronRight;
  faChevronUp = faChevronUp;
  @Input() movietitle: string = '';
  @Input() moviesdata: any;

  async clickSellAllBtn() {
    if (this.movietitle.toLowerCase().includes('latest')) {
      await this.router.navigate(['/latest']);
    } else if (this.movietitle.toLowerCase().includes('recommended')) {
      await this.router.navigate(['/recommended']);
    } else {
      await this.router.navigate(['/movie']);
    }
  }
}
