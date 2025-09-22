import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieProfileComponent } from './movie-profile.component';

describe('MovieProfileComponent', () => {
  let component: MovieProfileComponent;
  let fixture: ComponentFixture<MovieProfileComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MovieProfileComponent]
    });
    fixture = TestBed.createComponent(MovieProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
