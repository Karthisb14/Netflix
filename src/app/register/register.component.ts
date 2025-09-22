import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import {
  faSortDesc,
  faChevronRight,
  faCircleXmark,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  faSortDesc = faSortDesc;
  faChevronRight = faChevronRight;
  languages: string[] = ['English', 'Hindi'];
  email = new FormControl('', [Validators.required, Validators.email]);
}
