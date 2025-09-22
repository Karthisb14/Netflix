import { Component } from '@angular/core';
import {
  faChevronDown,
  faMagnifyingGlass,
  faBars,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  faChevronDown = faChevronDown;
  faMagnifyingGlass = faMagnifyingGlass;
  faBars = faBars;
  showNavModal = false;

  showModal() {
    this.showNavModal = !this.showNavModal;
    console.log(this.showNavModal);
  }
}
