import { Component } from '@angular/core';
import {
  faFacebookF,
  faInstagram,
  faYoutubeSquare,
  faTwitter,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';
import { faChevronRight, faChevronUp } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent {
  faChevronRight = faChevronRight;
  faChevronUp = faChevronUp;
  faFacebookF = faFacebookF;
  faInstagram = faInstagram;
  faYoutubeSquare = faYoutubeSquare;
  faTwitter = faTwitter;
  faLinkedin = faLinkedin;
}
